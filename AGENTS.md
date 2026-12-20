# Thirteen Rivers: rules for Codex

Build a browser game from the files in this folder. Read `handover/02-milestones.md` first, then the other handover files as each milestone needs them.

## Must hold at all times

- **Runs fully in the browser.** Static files only. No server, login, install, database or paid service. It must work from GitHub Pages in a subfolder.
- **Build first, test last.** Milestones 1 to 7 are for building. Do not write unit tests, end-to-end tests, screenshot checks or benchmarks before milestone 8. Before each push, only confirm that the build finishes and the page opens and plays without console errors.
- **Always playable.** Every push to `main` is a game the owner can open and play. Never leave a half-built screen reachable: hide it until it works.
- **Keep going.** Do not stop to ask. Take the simplest reading, write it in `handover/STATUS.md`, and carry on.
- Show a small `tanziro.com` link in the bottom right corner on every screen, always, including menus, pause and the share card. Style: `.mark` in `reference/ui/pixel.css`.

## Stack

- Vite, TypeScript (strict), Three.js 0.187.0 pinned, `WebGLRenderer` with GLSL. No WebGPU, no physics library, no UI framework.
- DOM and CSS for all UI. Port `reference/ui`. Do not draw UI in WebGL.
- Custom boat motion at a fixed 60 Hz step, with drawing interpolated between steps.
- `src/sim` and `src/jobs` never import Three.js, so they can be saved, resumed and tested.
- Every number a designer may change goes in `src/tuning.ts`, with the unit in the name. `reference/missions/tuning.js` is the start of it.

```
src/main.ts        boot, loop, screens
src/tuning.ts      all numbers
src/sim/           boat, collisions, traffic, bullets, waves, needs, weather
src/jobs/          generator, run, rng, save (port of reference/missions)
src/world/         chunk loading, region lookup (port of reference/lookdev/world.js)
src/render/        terrain, water, props, boats, light, fog, camera
src/ui/            pixel kit, HUD, screens, text.en.ts, text.bn.ts
src/audio/
public/world, public/models   already here, load at run time
```

## Publishing

- Build into `/docs` on `main` with `base: './'` and an empty `docs/.nojekyll`. GitHub Pages serves `main` + `/docs`.
- Push straight to `main` after every milestone, and more often if the page still plays. Never use GitHub Actions.
- Keep the handover files out of `/docs`.

## Look

- World: flat-shaded low poly, vertex colours, one shared material, calm natural colours, no texture images. Port the colours and shaders from `reference/lookdev/look.js` as they are.
- UI: pixel art. One UI pixel is 2 CSS px. Only the type sizes in `pixel.css`. Stepped corners, no rounded corners, no blur, no gradients, no italics. Panels stay small and hug their content. Text is centred on the visible face of its panel: see `handover/04-look-and-ui.md`.
- Mustard marks the one main action on a screen. Red means danger only.
- Do not add decoration, extra colours or glow.

## Water must feel big

- At least 70% of the frame must be water the current boat can enter, in normal play. Lean the camera toward open water.
- Do not scale the map, narrow the rivers or move banks. The map is final.
- Never show an empty frame: in any view at least six things are visible besides water (traffic, nets, hyacinth, buoys, chars, birds, banks).

## People and borders

- Patrols on every border are one unnamed "border patrol" in invented grey. No real flags, badges, ranks or force names.
- Kidnappers are a fictional river gang with no nationality, faith or real name. Camps are always on the Bangladesh side.
- The majhi never holds a gun. Only soldiers aboard can fire, and only while aboard. No blood, bodies or explosions of people.
- Turning back always ends a border chase. "Searchlight only" replaces bullets with light.

## Performance targets (checked in milestone 8, but build with them in mind)

- Phone: 60 fps, at most 120 draw calls and 200k triangles. Laptop: 250 calls, 600k triangles.
- Instance everything that repeats. Three detail levels for trees and houses. Pool bullets, wakes and splashes. Nothing allocates per frame.
- First playable view within 5 MB.

## Known traps

- Water is `R > 128` in chunk data. Treat 128 as land.
- Chunks marked `s` in `manifest.chunkMap` are open sea and have no file.
- Use `THREE.Timer`, not `Clock`; `PCFShadowMap`, not the soft variant; `DecompressionStream('gzip')` for chunk files.
- Models have the bow at +Z and the origin at the waterline.
- Serve chunk files as plain bytes. If a host adds `Content-Encoding: gzip`, skip the manual unzip.

## Keep this file current

Write `handover/STATUS.md` after every milestone: done, changed from the plan, next. If you resume after a break, read it first.
