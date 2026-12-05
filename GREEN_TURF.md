# GREEN TURF — modifications, hosting and Android WebView guide

GREEN TURF is a branded version of **Open Clutch XI** by Christopher Guindon
(https://github.com/chrisguindon/open-clutch-xi), licensed under the **Eclipse Public License 2.0**.
The original LICENSE, NOTICE.md and copyright headers are unchanged. Not affiliated with the Eclipse Foundation
or the original author. The football simulation, physics, AI, animation, rules, controls and camera are untouched.

## Modified files
| File | Change |
|---|---|
| `src/brand.ts` | Name GREEN TURF, logo lines, tagline, description, file prefix, board text, `stadiumName` (GREEN TURF ARENA), `logoPath`, `basedOn*` credit fields |
| `src/ui/ui.ts` | Logo image + text wordmark, CSP-safe logo fallback (`watchLogoErrors`), menu byline and About/credits now credit Open Clutch XI and its author |
| `src/ui/styles.css` | Blue palette replaced by football green / charcoal / white; logo-image sizing for mobile, landscape and desktop |
| `src/game/game.ts` | Loading text "Building GREEN TURF ARENA…" |
| `src/render/textures.ts` | Stadium LED boards: GREEN TURF panel and GREEN TURF ARENA panel added to the board texture (real texture, not a UI overlay) |
| `index.html` | theme-color |
| `public/favicon.svg`, `public/apple-touch-icon.png` | New generated "GT" monogram icons (green/black) |
| `public/assets/brand/README.txt` | Where to put the logo |
| `package.json` | name and description (author, license, repository kept) |
| `GREEN_TURF.md` | This file |

## Logo — action required
The logo URL is `https://i.postimg.cc/FRNWczwd/34482-removebg-preview.png`. My build environment has no internet, so I could not download it and no logo file is included.
1. Download that PNG on your computer.
2. Save it as `public/assets/brand/green-turf-logo.png` (exact name, lower case).
3. Run the build. The logo then appears beside GREEN TURF in the menu, loading screen, About/Welcome headings, stadium LED boards and the centre circle of the pitch.
Until the file exists, the same places show the GREEN (green) TURF (white) text only. To use another file name change `logoPath` in `src/brand.ts`.

## Build
```bash
npm ci
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build -> dist/
npm run preview    # serve dist/ on :4173
```
Node 22+ recommended. `vite.config.ts` uses `base: './'`, so `dist/` works from any sub-folder.

## Hosting
Upload the **contents of `dist/`** to any static host (e.g. `https://yourdomain.com/greenturf/`). No backend is needed.
Serve `hosting/headers.json` rules (CSP, caching) if your host supports headers. Use HTTPS. Keep `index.html` at the folder root.

## Android WebView integration (for your existing app; do not change the game for this)
- Load the game's URL directly, e.g. `https://yourdomain.com/greenturf/` (trailing slash).
- `settings.javaScriptEnabled = true`, `settings.domStorageEnabled = true` (saved settings use localStorage).
- `settings.mediaPlaybackRequiresUserGesture = false` is optional; the game starts audio after the first tap.
- Enable hardware acceleration (default); the game needs WebGL2 (Android System WebView 80+ recommended, keep it updated).
- Force landscape in the activity (`android:screenOrientation="sensorLandscape"`) and use full-screen / immersive mode.
- Do not embed it inside an `<iframe>`: the CSP has `frame-ancestors 'self'`. Loading it as the WebView's top-level page is fine.
- Do not use `file://` / `loadUrl("file:///android_asset/…")` unless tested: ES modules and fetch of assets can be blocked. Prefer https hosting.
- Handle back button with the WebView history or let the in-game Back buttons work.

## Verification status (honest)
What I did: read the project structure, build config, brand system, CSS and UI code; made the edits above.
What I could NOT do: my environment has no internet, so I could not `npm install`, run the dev server, run `npm run build`, run the
tests, play a match, or test touch/desktop/WebView. **Nothing has been built or run.** Please run `npm ci && npm run build` and `npm test`;
tell me any errors and I will fix them.

## Known limitations
- Logo file missing (see above); favicon is a generated monogram, not the logo.
- Some test fixtures and docs still mention "Open Clutch XI" on purpose (they refer to the original project).
- `public/NOTICE.txt` still describes the original project; it is the original notice and was left unchanged.
- Hidden original docs under `docs/` were not rebranded.
- The mobile touch controls, orientation handling and WebGL2 checks come from the original project; I did not alter or test them.
- Stadium: only the advertising-board texture was branded; no other stadium textures/models were changed.
- Tournament name "XI Nations Cup" kept (fictional).
