# Repository Guidelines

## Project Structure & Module Organization

This workspace contains the PIYUSH.WORLD Phase 1 React/TypeScript/Vite foundation. Dependencies and a lockfile are present; see docs/VERIFICATION.md for the current evidence.

- `src/app/` composes the experience.
- `src/components/` contains interface, navigation and loading UI.
- `src/scene/` separates core simulation, planets, camera, lighting and environment.
- `src/data/` owns portfolio content, body configuration and quality presets.
- `src/stores/`, `src/hooks/`, `src/utils/`, and `src/styles/` contain interaction state, hooks, calculations and CSS.
- `public/asset-manifest.json` tracks assets and licensing; texture/model/font/audio folders are reserved.
- `tests/*.test.ts` contains dependency-free Node tests; `docs/` records inspection and verification.

- `.agents/skills/threejs-engineering/SKILL.md` provides guidance for modular Three.js and React Three Fiber development.
- `.agents/skills/webgl-performance/SKILL.md` covers rendering performance and resource management.

When adding an application, document its actual layout here. Keep scene components, animation logic, UI, application state, and assets separate. Prefer focused modules over one component containing the entire 3D experience.

## Build, Test, and Development Commands

Run from the root with Node 22.12+ (Node 24 recommended). Use `npm.cmd` on PowerShell when npm.ps1 is blocked:

- Install: `npm.cmd ci` using the existing lockfile.
- Development: `npm.cmd run dev`.
- Verification: `npm.cmd test`, `npm.cmd run typecheck`, `npm.cmd run lint`.
- Production: `npm.cmd run build`; serve with `npm.cmd run preview`.

Keep the lockfile synchronized with dependency changes and report any checks that cannot run.

When introducing tooling, commit its manifest and lockfile, then document exact installation, local development, production build, and verification commands. Run commands from the directory containing the relevant manifest.

## Coding Style & Naming Conventions

TypeScript strict checking, ESLint flat configuration, and Prettier formatting settings are established. Use two-space indentation, single quotes, explicit types at module boundaries, and focused components. Follow existing conventions when editing guidance.

Use descriptive names that reflect responsibility, such as `CameraController` or `LightingSystem`. Keep components reusable and interfaces explicit. Verify dependency compatibility before adding libraries, and avoid unnecessary abstractions.

## Testing Guidelines

Use Node's test runner with `tests/*.test.ts` and `npm.cmd test`. No coverage threshold is configured. Add meaningful tests for calculations or behavior, and record browser checks separately in docs/VERIFICATION.md.

For interactive 3D changes, record manual checks for camera controls, resizing, asset loading, and mobile behavior. For performance changes, compare measured frame times, draw calls, and resource usage before and after the change.

## Commit & Pull Request Guidelines

This directory is not currently a Git repository, so no historical commit convention is available. Use concise, imperative commit subjects, such as `Add reusable camera controller`.

Pull requests should explain the change, include verification results, and link relevant issues. Attach screenshots or recordings for visible changes and measurements for performance claims. State any checks that could not be run.
