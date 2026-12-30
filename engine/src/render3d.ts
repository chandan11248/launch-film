// The film's 3D look: matte paper objects on a paper floor, drawn by accumulation. Every film frame is the average of
// many passes, each with its own light direction (soft shadows and real contact shading), lens position (focus) and
// instant (motion blur). The sampling pattern is fixed, so frames never flicker. Nothing here is random.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { PAPER, type V3 } from './plan';

export type { V3 };
export type Shot = {
  eye: V3; look: V3; /** vertical field of view, degrees */ fov: number;
  /** a point that is sharp, and the lens radius (0: everything sharp) */ sharp: V3; lens: number;
  /** direction towards the sun and the size of its disc (softness) */ sun: V3; soft: number;
  /** middle (x, z) and half-size of the area that casts and catches shadows */ area: V3;
};
export type Scene3D = { scene: THREE.Scene; /** pose everything for the instant t (seconds) */ pose: (t: number) => void };

const halton = (i: number, b: number) => { let f = 1, r = 0; for (let k = i; k > 0; k = Math.floor(k / b)) { f /= b; r += f * (k % b); } return r; };
const quad = (frag: string, uniforms: Record<string, THREE.IUniform>) => {
  const scene = new THREE.Scene();
  const m = new THREE.ShaderMaterial({ uniforms, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: frag });
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m));
  return { scene, u: m.uniforms };
};

export const paperMaterial = (map?: THREE.Texture, color = '#fbfaf7') => new THREE.MeshLambertMaterial({ color, map: map ?? null });
/** A thin slab whose two large faces carry a picture. */
export const slab = (w: number, h: number, d: number, face: THREE.Material, edge: THREE.Material, r = 0.011) => { const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), [edge, edge, edge, edge, face, face]); m.castShadow = m.receiveShadow = true; return m; };
export const texture = (c: HTMLCanvasElement | HTMLImageElement) => { const x = new THREE.Texture(c); x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 16; x.generateMipmaps = true; x.minFilter = THREE.LinearMipmapLinearFilter; x.needsUpdate = true; return x; };
export const stage = (color = PAPER) => {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(color);
  const g = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshLambertMaterial({ color })); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; scene.add(g);
  return scene;
};

// Shares of the open floor's light; they add up to 1, so open floor is exactly the paper colour and has no horizon.
const KEY = 0.5, SKY = 0.3, AIR = 0.2;

export class Renderer3D {
  r: THREE.WebGLRenderer; w = 0; h = 0; rt: THREE.WebGLRenderTarget[] = [];
  cam = new THREE.PerspectiveCamera(30, 16 / 9, 0.05, 200); flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  sun = new THREE.DirectionalLight('#ffffff', 1); air = new THREE.AmbientLight('#ffffff', AIR * Math.PI);
  add = quad('uniform sampler2D a, b; uniform float w; varying vec2 v; void main(){ gl_FragColor = vec4(texture2D(a, v).rgb + texture2D(b, v).rgb * w, 1.); }', { a: { value: null }, b: { value: null }, w: { value: 1 } });
  show = quad('uniform sampler2D a; varying vec2 v; float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); } void main(){ vec3 c = texture2D(a, v).rgb; c = mix(c * 12.92, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c)); c += (h(gl_FragCoord.xy) - .5) / 255.; gl_FragColor = vec4(c, 1.); }', { a: { value: null } });
  back: THREE.Color;
  constructor(canvas: HTMLCanvasElement, public world: Scene3D) {
    this.back = (world.scene.background as THREE.Color).clone(); world.scene.background = this.back.clone();
    this.r = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
    this.r.toneMapping = THREE.NoToneMapping; this.r.localClippingEnabled = true; this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFShadowMap; this.r.setPixelRatio(1);
    const s = this.sun; s.castShadow = true; s.shadow.mapSize.set(2048, 2048); s.shadow.bias = -0.0005; s.shadow.normalBias = 0.012;
    world.scene.add(s, s.target, this.air);
  }
  size(W: number, H: number) {
    if (this.w === W && this.h === H) return;
    this.rt.forEach((x) => x.dispose());
    const o = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false } as const;
    this.rt = [new THREE.WebGLRenderTarget(W, H, { ...o, type: THREE.HalfFloatType, depthBuffer: true }), new THREE.WebGLRenderTarget(W, H, { ...o, type: THREE.FloatType }), new THREE.WebGLRenderTarget(W, H, { ...o, type: THREE.FloatType })];
    this.w = W; this.h = H; this.r.setSize(W, H, false);
  }
  draw(t: number, shot: (t: number) => Shot, S: number, shutter: number, steps: number, W: number, H: number) {
    this.size(W, H);
    const { r, sun, cam, rt, world } = this, [one, ...acc] = rt;
    let from = 0, last = -1;
    r.setRenderTarget(acc[0]); r.setClearColor(0x000000, 1); r.clear();
    const keyN = Math.round(S * 0.4), skyN = S - keyN;
    for (let k = 0; k < S; k++) {
      const q = k % steps, ti = t + ((q + 0.5) / steps - 0.5) * shutter;
      if (q !== last) { last = q; world.pose(ti); }
      const s = shot(ti), eye = new THREE.Vector3(...s.eye), look = new THREE.Vector3(...s.look);
      cam.position.copy(eye); cam.up.set(0, 1, 0); cam.lookAt(look); cam.updateMatrix();
      const X = new THREE.Vector3().setFromMatrixColumn(cam.matrix, 0), Y = new THREE.Vector3().setFromMatrixColumn(cam.matrix, 1), Z = new THREE.Vector3().setFromMatrixColumn(cam.matrix, 2);
      const focus = Math.max(0.05, -new THREE.Vector3(...s.sharp).sub(eye).dot(Z));
      // lens and sub-pixel jitter through a sheared frustum: the plane in focus stays put
      const la = halton(k + 1, 2) * 2 * Math.PI, lr = Math.sqrt(halton(k + 1, 3)) * s.lens, ox = Math.cos(la) * lr, oy = Math.sin(la) * lr;
      const jx = (halton(k + 1, 5) - 0.5) / W, jy = (halton(k + 1, 7) - 0.5) / H;
      cam.position.addScaledVector(X, ox).addScaledVector(Y, oy); cam.updateMatrixWorld(true);
      const near = Math.max(0.05, s.eye[1] * 0.1), far = 200, th = near * Math.tan((s.fov * Math.PI) / 360), tw = th * (W / H), sx = (-ox * near) / focus + jx * 2 * tw, sy = (-oy * near) / focus + jy * 2 * th;
      cam.projectionMatrix.makePerspective(-tw + sx, tw + sx, th + sy, -th + sy, near, far, THREE.WebGLCoordinateSystem); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
      // this pass's light: a point on the sun's disc, or a direction from the sky
      const dir = new THREE.Vector3(); let I: number;
      if (k < keyN) {
        dir.set(...s.sun).normalize();
        const a = halton(k + 1, 2) * 2 * Math.PI, rr = Math.sqrt(halton(k + 1, 3)) * s.soft, n = new THREE.Vector3(0, 1, 0).cross(dir).normalize(), b = dir.clone().cross(n);
        dir.addScaledVector(n, Math.cos(a) * rr).addScaledVector(b, Math.sin(a) * rr).normalize(); I = (KEY * Math.PI) / keyN / dir.y; // every sample lights the open floor equally
      } else {
        const m = k - keyN, c = Math.sqrt(1 - ((m + 0.5) / skyN) * 0.94), a = m * 2.399963, si = Math.sqrt(1 - c * c); dir.set(Math.cos(a) * si, c, Math.sin(a) * si); I = (SKY * Math.PI) / skyN / c;
      }
      (world.scene.background as THREE.Color).copy(this.back).multiplyScalar((k < keyN ? (KEY * S) / keyN : (SKY * S) / skyN) + AIR); // as bright as the open floor in this very pass, or the horizon would show
      const [ax, az, ah] = s.area; sun.target.position.set(ax, 0, az); sun.target.updateMatrixWorld(); sun.position.set(ax, 0, az).addScaledVector(dir, 60); sun.intensity = I * S;
      sun.shadow.radius = k < keyN ? 2 : 4.5;
      const sc = sun.shadow.camera; sc.left = sc.bottom = -ah; sc.right = sc.top = ah; sc.near = 1; sc.far = 130; sc.updateProjectionMatrix();
      r.setRenderTarget(one); r.clear(); r.render(world.scene, cam);
      this.add.u.a.value = acc[from].texture; this.add.u.b.value = one.texture; this.add.u.w.value = 1 / S; from = 1 - from; r.setRenderTarget(acc[from]); r.render(this.add.scene, this.flat);
    }
    this.show.u.a.value = acc[from].texture; r.setRenderTarget(null); r.render(this.show.scene, this.flat);
    const g = r.getContext(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4)); // the screenshot must see this frame
  }
}
