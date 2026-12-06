# PIYUSH.WORLD

A cinematic solar-system portfolio foundation for Piyush Salunke. The solar system is the navigation: nine bodies connect to Home, Technical interests, About, Education, Projects, Experience, Research, Skills and Contact.

Phase 2 passes automated production-preview checks with procedural Earth clouds. The latest [verification results](docs/VERIFICATION.md) include guided framing, bundle sizes and screenshots. Physical-device acceptance follows the [Windows hardware procedure](docs/HARDWARE-TEST.md).

## Run locally

Use Node 22.12+ (Node 24 recommended), from `C:\Users\Piyush\PIYUSH-WORLD`:

```powershell
npm.cmd install
npm.cmd run dev
```

Open the URL printed by Vite (normally `http://127.0.0.1:5173`). `npm.cmd` avoids PowerShell's blocked npm.ps1 wrapper. Use `npm.cmd ci` for a clean installation from the checked-in lockfile.

```powershell
npm.cmd test
npm.cmd run typecheck
npm.cmd run lint
npm.cmd run build
npm.cmd run preview
```

`test` uses Node's native TypeScript stripping and test runner; tests are `tests/*.test.ts`. `build` runs TypeScript checking before producing `dist/`. Vite uses its runner configuration loader to avoid restricted parent-directory access during config bundling. The installed dependency tree reports no invalid or missing packages.

## Architecture

```text
src/
  app/                     Application composition
  components/
    interface/             Toolbar and portfolio panel
    navigation/            Accessible destination directory
    loading/               Initial reveal
  scene/
    core/                  Canvas, renderer guard, simulation clock
    planets/               Reusable body, orbit and temporary surface study
    camera/                GSAP transitions and free controls
    lighting/              Solar and ambient illumination
    environment/           Single-draw-call point star field
  data/                    Portfolio content, body configuration and quality presets
  hooks/                   Reduced-motion preference
  stores/                  Zustand interaction state
  styles/                  Responsive UI and loading animations
  utils/                   Pure orbital position and framing calculations
public/
  textures/ models/ fonts/ audio/   Reserved asset directories
  asset-manifest.json              Asset and license tracking
tests/                     Orbital, navigation, framing and quality-budget tests
docs/                      Inspection, decisions, backlog and verification evidence
```

## Controls and content

- Guided: select a destination in the directory or click a planet. The camera focuses it and reveals structured portfolio content.
- Free flight: drag to orbit, scroll/pinch to zoom, arrow keys to rotate. Select a planet to return to guided focus.
- Reset / R / Escape: return to overview. Pause: stop orbital and axial motion.
- Quality: High, Medium and Low alter capped DPR, stars and sphere resolution. Mobile/coarse-pointer devices start at Low; desktop starts at Medium.
- Sound is off and visibly disabled because no licensed audio is integrated.

Edit all personal content in `src/data/portfolio.ts`. Bracketed editable placeholders identify missing information. No unverified project metrics, achievements, institutions or contact links are supplied. Current panels are basic foundation views; deeper interactions and final content belong to later phases.

## Visual and performance boundaries

The eight 2K planetary maps are attributed to Solar System Scope under CC BY 4.0; source and provenance are recorded in `public/asset-manifest.json`. SHA-256 checks confirm identity with the local reference repository files, which attribute their textures to that provider; prior modifications and exact byte identity with original downloads remain unverified. Earth clouds and Saturn rings are procedural approximations, and Earth night lights and normal/roughness maps are not integrated. Geometry and orbits use artistic scaling. Typography uses system fonts; there are no remote font or texture requests.

Stars use one points buffer rather than individual meshes. Orbital and rotation updates use refs, not React frame state. Hidden tabs stop rendering. Bloom is enabled on medium and high quality; low skips postprocessing. Three Fiber disposes declarative resources; loaded textures, event listeners and GSAP timelines clean up on unmount. Reduced motion suppresses continuous planetary animation. Rendering errors/context loss keep DOM navigation usable.

Read [inspection and Phase 2 plan](docs/IMPLEMENTATION.md) and [executed checks and browser acceptance checklist](docs/VERIFICATION.md). No performance benchmark has been recorded yet.
