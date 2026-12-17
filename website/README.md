# Project website

A static page: `index.html`, `styles.css`, `app.js`, `playcheck.js` and
`assets/`. Published together with the playable simulator on Cloudflare Pages.

```sh
python -m http.server 8000 --directory website
```

Open **http://127.0.0.1:8000/** to look at the page alone.

- Benchmark numbers in `app.js` are copied from `benchmark/benchmark.json` and,
  for the final version, `benchmark/evidence/final/summary.json`.
- The page opens in German for visitors from Austria, Germany and Switzerland
  and in English everywhere else. The country comes from Cloudflare's
  `/cdn-cgi/trace`, which Pages answers on the visitor's own origin; on a host
  that does not answer it the browser language and clock are the fallback.
  `?lang=en` / `?lang=de` and the EN / DE buttons override the default, and a
  click is remembered.
- `playcheck.js` is the "Check my computer and play" button: WebGPU, phone or
  computer, memory and a 0.5 s GPU test decide between "ready", "probably
  slow" and "cannot run". "Watch the video" is always offered. The GPU line
  (`GOOD_GFLOPS`) is set from one laptop with Intel UHD graphics.
- The video in the Play section is a 1080p recording (about 121 MB) split into
  byte-identical parts under `assets/`, listed in `assets/gameplay.json`. Each
  part is under Cloudflare's 25 MiB file limit; the player joins them into a
  blob so the scrubber works for the whole film (pages.dev answers Range
  requests with the whole file). On a wide desktop screen with a mouse the film
  downloads in the background after the rest of the page has loaded; touch
  devices, Save-Data and reduced data wait for the play button. A progress
  state shows while it loads. The player has 1x / 2x / 3x / 4x speed and
  fullscreen.
- The hero film `assets/hero.mp4` is rendered from the game by
  `tidewater-game/app/tools/hero/`, with `assets/hero-poster.jpg` as poster fallback.
  `build-site.mjs` makes a 720p copy for desktop and a 540p copy for phones and
  portrait screens, which show the whole 16:9 frame. Reduced-motion and data-saver
  settings show the poster instead.

## Publish on Cloudflare Pages

The site is the website at `/` and the game at `/play/`, about 1,700 files and
400 MB, all under Cloudflare's 25 MiB file limit. Free plan, no traffic limit.

Build, from the repository root:

```powershell
npm --prefix tidewater-game/app run build:web
node tools/build-site.mjs
```

`build:web` builds the game without its offline cache (it would make every
visitor download everything) and loads the one file over 25 MiB, the WebGPU
runtime of onnxruntime-web, from jsDelivr with a checksum. `build-site.mjs`
puts website and game together in `site/`, writes `site/_headers` (the game
needs cross-origin isolation, the website does not) and makes 720p and mobile
540p copies of the hero film.

Test locally with the same headers, then open http://127.0.0.1:8788/:

```powershell
node tools/serve-site.mjs
```

`node tools/serve-site.mjs 8788 300` adds 300 ms to every response, which is
roughly what loading over the internet feels like. On this project's test
laptop the game is ready in about 2.5 minutes from Cloudflare; most of that is
compiling graphics and the physics world, not downloading.

Upload (the dashboard's drag-and-drop takes at most 1,000 files, so use
Wrangler):

```powershell
npx wrangler login
npx wrangler pages deploy site --project-name aerodock --branch main
```

The project `aerodock` exists; the site is at
**https://aerodock-b9t.pages.dev/** (Cloudflare added the suffix). Repeat the
build and the deploy after any change; only changed files are uploaded.
