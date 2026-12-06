# Phase 0 inspection and implementation plan

Historical inspection: dependencies were subsequently installed locally, the lockfile generated, and follow-up checks recorded in VERIFICATION.md. Earlier statements below about unavailable installation describe the original inspection environment.

## Inspection

Inspected the workspace before modification: AGENTS.md, the complete threejs-engineering and webgl-performance skills, the skill backup folder and the existing repair script. No application, manifest, node_modules, tests, build configuration, or Git repository existed. Existing guidance and scripts were retained.

Toolkit: `C:/Users/Piyush/PIYUSH-WORLD-TOOLKIT`. All six requested repositories exist. Inspected Fiber's package declarations, Drei's OrbitControls source and package declarations, react-postprocessing's package and EffectComposer source, Three's package, and model-solar-system's orbit renderer and README. The latter documents camera-follow and quality issues, informing the decision to freeze orbital motion during focus and derive quality directly from store state. gltfjsx is available but not needed without models. No reference application or asset was copied.

Installed versions before work: none. Available runtime: Node 24.21.0. Toolkit source versions include Fiber 9.8.1, Three 0.187.0, and react-postprocessing 3.2.2; Drei's source manifest uses a semantic-release placeholder. These are references, not installed application dependencies.

Peer declarations in those sources establish React 19 + Fiber 9 + Drei 10 and Three >=0.159 as the intended family; react-postprocessing 3 also targets React 19 / Fiber 9. Exact pinned release metadata could not be fetched because npm registry access fails with EACCES. Therefore exact selected-release compatibility and package availability remain unverified until installation. No `--force` or `--legacy-peer-deps` was used.

## Sequencing

1. Foundation: Vite/React/TypeScript, responsive shell, structured content, scene modules.
2. Foundation: efficient point stars, temporary PBR planetary studies, inclined orbits, Sun light, orbital and axial animation.
3. Foundation: GSAP camera focus/reset, destination selection, controls and loading reveal, quality presets, accessible content fallback.
4. Verification: pure orbital/navigation/framing/budget tests, source syntax check, then dependency installation, full typecheck/lint/build and browser checks when permitted.
5. Stop and report Phase 1. Do not start Phase 2 automatically.

## Technical risks and choices

- Network denial blocks installation and generation of an authentic lockfile. Do not invent a lockfile or claim a successful build.
- Distances, radii, inclinations and periods are artistic, not a scale simulation. This is shown in the interface.
- Temporary object-space bands and grain are surface studies, not NASA-quality assets. They are explicitly named in code and UI.
- Focus freezes orbital translation to prevent a moving target drifting out of the camera. Axial rotation remains independent; Pause stops both.
- One GSAP timeline owns camera transitions. Previous timelines are killed before new transitions; free controls are disabled during a transition.
- Device-oriented initial presets and manual selection are present. Automatic adaptation based on measured frame time belongs to Phase 5.
- Renderer creation attributes such as antialiasing are initial context settings; switching presets changes DPR, stars and geometry without replacing the renderer.
- No postprocessing is active in Phase 1. Its dependencies are declared for the requested stack; bloom, rings and atmosphere belong to Phase 2.
- WebGL failures retain DOM navigation/content. Context loss switches to an explicit retry screen; recovery currently requires reload.
- No fabricated contact URLs or project claims. Missing details are visible editable text in `src/data/portfolio.ts`.

## Phase 2 backlog (not implemented)

1. Source and verify licensed albedo, bump/normal and roughness maps; record source URLs, attribution, license, resolution and sizes in the asset manifest.
2. Earth cloud and night-light layers; atmospheric Fresnel/scattering studies.
3. Saturn ring geometry, opacity map and physically considered light response.
4. Solar surface shader and restrained high/medium bloom using React Three Postprocessing.
5. Evaluate close-up texture streaming and compressed variants; compare quality presets in browser.
6. Art-direct scene framing and lighting using actual viewport screenshots, then review with the user before proceeding to later phases.
