# Credits and licences

What this kit is built from, who made it, and what one has to keep in mind.

| What | By | Licence | What it means for the film |
|---|---|---|---|
| Remotion 4.0.545, draws the frames in a browser | Remotion AG | Remotion licence | **Free for private persons, for companies with up to 3 people, for non-profits and for trying it out. Larger companies need a company licence: remotion.dev/license.** |
| three.js, React, TypeScript, esbuild, xterm.js, fontkit, Playwright | their authors | MIT or Apache 2.0 | nothing to do |
| The fonts: Geist and Geist Mono, Archivo, Literata, Outfit | Vercel with Basement Studio; Omnibus-Type; TypeTogether; the Outfit project | SIL Open Font License 1.1 | may be used in every film |
| Pictures fetched with `npm run things` and `npm run photo` | the photographers, via Wikimedia Commons | public domain, CC0, CC BY, a few CC BY-SA | for CC BY the name has to be mentioned. The last picture of the film names them, and the lines of `photos/credits.txt` belong into the text below the film |
| Symbols of companies and products | their owners | mostly too simple for copyright, but protected as **trademarks** | they may be shown when the film is about them, as in a report. They must not look as if their owner had made or recommended the film: `not_by` puts "An independent film. Not made by ..." on the last picture |
| Photographed pages of the web | their owners | a quotation: the source of what the film says | show the one passage that matters, and name the page; `photos/credits.txt` has the address |
| The music: "Autofahren" by Mauro Urbina, "Mountains" by Andrew Ev, "Masking the Masters" by Eugenio Mininni, "Dreaming of You" by Michael Ramir C., "Hollidays" by Grigoriy Nuzhny | the composers, via Mixkit | Mixkit Stock Music Free License | free for commercial and private films on the web: YouTube, social media, online advertisements, podcasts, teaching. **Not allowed: TV and radio, CDs and DVDs, video games**, and it must not be published as music. If a platform reports a claim, Mixkit asks to be told: team@mixkit.co. Source: mixkit.co/license, read in December 2026. |
| 9 sound effects | Mixkit | Mixkit Sound Effects Free License | free in every kind of film, also on TV. **Must not be passed on as files, in a tool or in a template.** That is why this kit does not contain them: it fetches them from Mixkit on every computer, once. |
| 7 sound effects | Kenney (kenney.nl), via OpenGameArt | CC0 | free for everything; they are part of the kit, in `tools/effects.json` |
| Qwen3-TTS VoiceDesign, the narrator | Qwen team, Alibaba Cloud | Apache 2.0 | the voice is made up and belongs to no real person. Some platforms ask for a note when a voice is made by a computer; say so if they do. |
| Kokoro 82M, the small narrator | hexgrad; ONNX version by thewh1teagle | Apache 2.0 / MIT | the same |
| faster-whisper, Whisper small.en: listens to the takes | SYSTRAN, OpenAI | MIT | only runs on this computer |
| DNSMOS P.835: how natural a voice sounds | Microsoft | MIT (code), CC BY 4.0 (model) | only runs on this computer |
| ffmpeg | the FFmpeg team | LGPL / GPL | only runs on this computer |

Ideas that shaped the way of working:

- **cinetic** by Leonxlnx (MIT, github.com/Leonxlnx/cinetic): look at stills before motion, words masked and in the time of the voice, no template look.
- **video-shotcraft** by Vincentwei1021 (Apache 2.0, github.com/Vincentwei1021/video-shotcraft): one idea per shot, a sound for every move, checking a film with numbers.

All 3D scenes, cameras, the text motion, the terminal recorder and the sound design were written for this kit.

**In the hands of the person who makes a film:** the right to show the product, its logo, its screens and everything on them; a source for every claim; and permission from every real person who can be seen, heard or read in it.
