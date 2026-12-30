// The voice models: which files, from where, and their checksums, so that every computer gets exactly the ones this kit was
// tested with. They are kept in ~/.cache/launch-film; delete that folder to free the space.
import { join } from 'node:path';
import { fetchAll } from './fetch.mjs';
import { CACHE } from './say.mjs';

const hf = (repo, rev, list) => list.map(([path, size, sha256]) => ({ url: `https://huggingface.co/${repo}/resolve/${rev}/${path}`, path, size, sha256 })), TOKENIZER = [['merges.txt', 1671839], ['preprocessor_config.json', 127], ['tokenizer_config.json', 7344], ['vocab.json', 2776833], ['generation_config.json', 245], ['speech_tokenizer/config.json', 2336], ['speech_tokenizer/configuration.json', 76], ['speech_tokenizer/preprocessor_config.json', 234], ['speech_tokenizer/model.safetensors', 682293092, '836b7b357f5ea43e889936a3709af68dfe3751881acefe4ecf0dbd30ba571258']];
const KOKORO = 'https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/';
export const MODELS = {
  'qwen-mlx': ['the narrator', hf('mlx-community/Qwen3-TTS-12Hz-1.7B-VoiceDesign-8bit', 'f90d617701d9f7f4ca499291e0b57f2b3c2fd2ee', [['config.json', 5437], ['model.safetensors.index.json', 71786], ['model.safetensors', 2393308931, '1a84179d87c972353ccdd9b48f3c4422509b3d1b11030d32358312fb0f3800d7'], ...TOKENIZER])],
  'qwen-torch': ['the narrator', hf('Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign', '5ecdb67327fd37bb2e042aab12ff7391903235d3', [['config.json', 4421], ['model.safetensors', 3833402552, '391e8db219f292c515297cdceeb43e4eae67cdde35fa57e79a6a8a532fca0522'], ...TOKENIZER])],
  kokoro: ['the small narrator', [['kokoro-v1.0.fp16.onnx', 177464787, 'c1610a859f3bdea01107e73e50100685af38fff88f5cd8e5c56df109ec880204'], ['voices-v1.0.bin', 28214398, 'bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d']].map(([path, size, sha256]) => ({ url: KOKORO + path, path, size, sha256 }))],
  whisper: ['the listener', hf('Systran/faster-whisper-small.en', 'd1d751a5f8271d482d14ca55d9e2deeebbae577f', [['config.json', 2657], ['model.bin', 483545366, '62b2a45b05ee59acb4a5341b33ee35e041395d378d418a18acfe4c9e768ee37a'], ['tokenizer.json', 2128466], ['vocabulary.txt', 422309]])],
  dnsmos: ['the sound judge', [{ url: 'https://github.com/microsoft/DNS-Challenge/raw/master/DNSMOS/DNSMOS/sig_bak_ovr.onnx', path: 'sig_bak_ovr.onnx', size: 1157965, sha256: '269fbebdb513aa23cddfbb593542ecc540284a91849ac50516870e1ac78f6edd' }]],
};
export const getModels = async (...names) => { for (const n of names) await fetchAll(MODELS[n][0], MODELS[n][1].map((f) => ({ ...f, to: join(CACHE, n, f.path) }))); };
if (process.argv[1]?.endsWith('models.mjs')) await getModels(...process.argv.slice(2));
