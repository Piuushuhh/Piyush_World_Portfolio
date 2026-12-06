# Phase 1 verification

## Latest Phase 2 hardware-readiness pass

The settled guided camera targets the planet center. It uses the effective vertical field of view, orbital distance and solar radius to place the entire solar sphere below the camera’s bottom clipping plane, including an 8% radius allowance for the bright limb. This applies across the width of the view, including the directory. The existing GSAP interpolation and free orbit controls still handle travel and manual movement. The clearance guarantee covers the settled pose.

TypeScript, ESLint, all five Node tests and the production build passed. The framing regression checks all eight planets at 48 orbital positions and three aspect ratios with Three.js frustum planes. The production Chromium smoke run selected all nine destinations, exercised reset, free-flight inputs, quality changes, pause/resume, resize, context-loss retry and emulated touch. The desktop error collector reported zero page, console or HTTP errors. The updated Mercury screenshot shows the globe centered with the directory against dark sky. See [captured views](phase2-screenshots/).

Vite reported the following raw / gzip sizes in decimal kB: interface 238.06 / 75.26, scene 964.31 / 270.52, optional effects 66.98 / 16.87. Low quality now avoids loading the bloom module. Medium and High load it on demand. The core scene still exceeds the chunk warning threshold. The prior draw-call measurement was 38 per animation callback at Medium in SwiftShader. Separate sphere geometries allow independent tessellation and layers. Sharing geometry alone would leave individual material draw calls intact. Eight 2K albedos decoded as RGBA8 with full mip chains would occupy approximately 85.3 MiB (estimate, excluding render targets). No new shader variants or resolution reductions were introduced. First-use shader stalls and driver allocations require hardware profiling.

The publisher links for [2k_earth_clouds.jpg](https://www.solarsystemscope.com/textures/download/2k_earth_clouds.jpg) and [2k_earth_nightmap.jpg](https://www.solarsystemscope.com/textures/download/2k_earth_nightmap.jpg) were verified on its CC BY 4.0 texture page. Direct workspace HTTPS failed. Both candidates are recorded in the manifest. Clouds use the procedural layer and city lights are absent.

Physical RTX frame times, GPU utilization, dedicated memory, thermal behavior and ten-minute stability remain pending. See the [Windows hardware procedure](HARDWARE-TEST.md). Earlier sections below are historical.

## Phase 2 finalization pass

- The eight local 2048×1024 JPEGs total 3,334,108 bytes on disk. SHA-256 comparison confirms each is identical to its corresponding `model-solar-system/public/assets/2k_*.jpeg` reference file, revision `01b8ad5861275cedeaf5e49969918441fdc01fb8`. The reference's `src/data/astronomicalBodyData.ts` attributes textures to Solar System Scope. The provider's texture page states CC BY 4.0. Original provider downloads could not be accessed from this sandbox, so original byte identity and prior modifications remain unverified; see the manifest for candidate source filenames, checksums and attribution.
- The provider lists cloud and night maps under the same license, but their files cannot be downloaded here. Local Three.js example files lack sufficiently established per-file provenance, so they were not copied. Procedural clouds and no night lights remain; other surface detail maps remain unavailable. Earth atmosphere now responds to the Sun and uses a narrower shell.
- Visual inspection revealed Mercury's camera intersected the Sun, Venus was overexposed, and the mobile panel obscured the focused planet. Camera approach, solar intensity and mobile panel height were adjusted. Captures are in `docs/phase2-screenshots/` for overview, all nine destinations and an emulated mobile view. The Mercury focus can still place the Sun behind the navigation directory, reducing contrast; further art direction is needed.
- Production build: interface JS **238.04 kB raw / 75.25 kB gzip**, scene JS **1,030.06 kB raw / 286.48 kB gzip**, CSS **12.32 kB raw / 3.57 kB gzip**. The scene chunk retains the Vite >500 kB warning. Scene code is dynamically imported, while all eight JPEGs are fetched on scene mount; each is disposed on unmount. JPEG compresses downloads, not GPU textures. No GLTF assets are used; KTX2 would require a conversion/transcoder pipeline and was not added without device measurements.
- `npm ls` shows Three 0.180 deduplicated throughout the main scene and a nested Three 0.170 under Drei's stats-gl; a nested dependency on disk does not by itself establish duplicate code in the shipped chunk. No forced dependency overrides were applied. Medium/high use bloom; low skips it. DPR caps are high 1.75, medium 1.25, low 1.0; no automatic frame-time adaptation is implemented.
- Automated production-preview Chromium using SwiftShader: all nine directory selections and location labels, reset, quality selection, pause/resume, resize, free-flight mouse and keyboard events, simulated WebGL context loss and reload retry, and emulated mobile directory tap and touch-drag events were exercised without page/console/HTTP errors. The input smoke test does not independently quantify camera displacement or prove physical touchscreen gestures.
- A 60-second software-WebGL overview soak at 1024×720 recorded 564 animation-frame callbacks in 60.0 seconds (~9.4 fps), 38 WebGL draw calls per callback, and API-tracked texture/buffer counts of 29/59 at both endpoints. These are software-emulation and API-call measurements, not GPU frame-time, GPU memory, performance on the RTX 4050, or a long-duration leak proof. Quality switching, context-loss reload and scene cleanup should still be profiled on physical hardware.
- Typecheck, ESLint, four Node tests and production build passed. Mobile pinch, physical touch, actual GPU frame times, texture failure recovery, extended runtime, and memory profiling remain unverified. Phase 2 is not declared fully complete while these limitations and the missing cloud/night maps remain.

## Phase 2 follow-up

Eight local 2048×1024 maps were copied from the toolkit's model-solar-system repository, whose source identifies Solar System Scope as the texture origin. The provider's texture page states CC BY 4.0; the reference repository does not identify prior transformations, and original byte identity has not been verified. Detailed credits and the procedural/missing assets are in public/asset-manifest.json.

Typecheck, ESLint, four tests and production build pass. The build splits the interface (238 kB, 75 kB gzip) from the 3D scene (approximately 1,030 kB, 286 kB gzip); the latter still triggers the >500 kB warning. These are bundle sizes, not runtime performance measurements.

Production preview was tested in headless Chromium using software WebGL: Sun, Earth, Jupiter, Saturn and Neptune panels, reset and low-quality selection worked, and no console, page or HTTP errors were observed. The first visual inspection showed the camera viewing Earth's night side; the camera was adjusted toward the sunlit hemisphere, and a second screenshot confirmed the lit surface. The sandbox prevents the dev server's esbuild optimizer from traversing the parent directory, so production preview used the runner config loader instead. Hardware FPS, GPU memory, touch gestures, long-duration behavior, texture failure and mobile rendering remain unmeasured.

## Executed in this environment

### Follow-up after local installation

- `npm.cmd ls --depth=0` succeeded; the full dependency tree reported no missing or invalid packages. Lockfile version 3 contains 293 package entries and root dependencies matching package.json.
- `npm.cmd run typecheck`: passed. `npm.cmd run lint`: passed. `npm.cmd test`: 4 passed.
- The default Vite config bundler failed to read the parent directory under the sandbox. The Vite runner config loader built successfully; the dev/build scripts now use it. The production bundle warns that its main JavaScript chunk exceeds 500 kB.
- Headless Chromium with software WebGL rendered a canvas. Automated smoke checks selected all nine directory destinations and checked panels and location labels, used reset, free mode, arrow key, quality and pause/resume, and opened Mars via the mobile directory at 390×844. No page or console errors were reported; no horizontal overflow was found at that viewport. These checks do not establish camera motion, touch gestures, hardware GPU performance or long-running stability.
- The following earlier entries describe the original restricted-network session and are retained as historical evidence.

- `npm.cmd test`: **4 passed**, 0 failed. Tests cover orbital radius and finite coordinates over long simulation, all nine content destinations, portrait focus margins and preset budgets. These tests run without third-party packages on Node 24.
- Used the existing local npm cache's TypeScript 5.9.3 compiler to run `transpileModule` over all 19 source TS/TSX files: **0 syntax diagnostics**. This is a syntax check, not a full typecheck.
- `npm.cmd install --cache .npm-cache --fetch-retries=0 --fetch-timeout=10000 --no-audit --no-fund`: **blocked**, registry fetch EACCES. Fiber/Drei/postprocessing are absent from the cache; offline installation is unavailable.
- `npm.cmd run build`: **blocked**, `tsc` unavailable because dependencies could not be installed.
- `npm.cmd run lint`: **blocked**, `eslint` unavailable for the same reason.
- Browser rendering and console checks: **not run**; no runnable dependency installation. No frame-rate, GPU memory or mobile-performance claims are made.
- Lockfile: **not generated**. Generate a real `package-lock.json` through a successful installation and retain it before treating Phase 1 as verified.

## Required acceptance checks after installation

Run `npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd test`, `npm.cmd run build`, then `npm.cmd run dev` from the project root. Resolve every reported issue before marking Phase 1 complete.

1. Desktop: black loading screen, subtle stars, reveal, and camera settle. Confirm no console errors or failed network requests.
2. Select each of the nine menu destinations, then each visible planet. Confirm correct content, smooth focus, and camera target stability. Repeat selections rapidly to check transition cancellation.
3. Use overview, the wordmark, Reset, R and Escape. Confirm smooth return without abrupt jumps.
4. Free flight: drag to orbit, wheel to zoom, arrow keys to rotate. Confirm controls do not fight the transition and input on selects/buttons does not move the camera.
5. Pause/resume: confirm orbital and axial motion stop. Focused orbital motion intentionally stays paused until overview.
6. Mobile at 390×844 and 360×740: open/close destination menu, select all entries, scroll longer panels, drag and pinch, rotate device, and confirm no horizontal overflow. Check 768px and 1440px widths and short landscape layouts.
7. Keyboard: Tab/Enter through destination navigation, focus outlines, panel heading announcement, skip link and quality select. Check reduced-motion OS setting.
8. All presets: confirm changed star count, sphere detail and capped DPR. Use renderer.info to record calls, triangles, geometries and textures, plus measured frame time. Compare only measured results.
9. Simulate WebGL context loss and unavailable WebGL. Confirm readable DOM content and retry control. Reload to retry. Confirm no endless loader.
10. Hide and restore the tab. Confirm rendering suspends and orbital motion does not jump after resuming.
11. Run for at least ten minutes while alternating presets and destinations. Inspect GPU resource counts for growth. React Three Fiber owns declarative geometry/material disposal; GSAP timelines and event listeners have cleanup.
12. External asset loading: not applicable in Phase 1. In Phase 2 test network failures, disposal and texture resolution tiers explicitly.
