# C2/HMI Drone POC — Frontend Map Foundation (Design)

**Date:** 2026-06-03
**Author:** Nofar Lavy (designed with Claude)
**Status:** Draft — awaiting user review

---

## 1. Context

This `uvPoc` repository is a personal proof-of-concept for an upcoming work project: a Command & Control (C2) and Human–Machine Interface (HMI) system for controlling drones. The full work system will have a UDP service layer, a GIS layer, and a frontend. Requirements for the work project are not yet finalized; this POC exists so the developer can learn the architecture and the relevant technologies incrementally before/while doing the real project.

This design covers the **first frontend iteration only**: the application shell and a working map. Backend, real-time data flow, and drone-specific features are explicitly deferred to later iterations.

## 2. Goals

- Stand up a foundation for a future C2/HMI system that can grow without restructuring later.
- Make every step small enough to learn from — one concept per step, with checkpoints.
- Use a tech stack that gives full control over the map layer (important for C2-grade interactions later).
- Establish a monorepo shape that anticipates a Node.js/TypeScript backend without forcing it now.

## 3. Non-Goals (this iteration)

- Drone markers, flight paths, geofences, mission planning UI.
- Real-time data: WebSocket client, UDP-bridge service, sensor feeds.
- Backend implementation (folder is a placeholder only).
- Tests (Vitest, RTL, e2e) — deferred until app shape stabilizes.
- Routing, multi-page navigation, auth.
- Production hardening: error boundaries beyond minimum, env config, telemetry.
- State management (Zustand/Redux/Jotai) — added when there is shared state to manage.

## 4. Tech Stack Decisions

| Concern | Choice | Rationale |
|---|---|---|
| Monorepo | **pnpm workspaces** | Lightweight, fast, strict isolation. No Lerna/Nx/Turborepo yet — pnpm workspaces alone are sufficient at this scale; orchestration can layer on later. |
| Backend language (future) | Node.js / TypeScript | Decided by user; influences monorepo tooling choice. |
| Frontend build tool | **Vite** | Fast dev server, simple config, modern defaults. |
| Frontend framework | React + TypeScript | Industry standard; TS catches mistakes the user is learning the language for. |
| Map library | **MapLibre GL JS used directly** (no `react-map-gl` wrapper) | C2/HMI needs raw map control later (custom WebGL layers, high-frequency marker updates for fleets, draw modes, sensor footprints). Wrappers fight you on those. The ~30 lines of boilerplate to integrate manually pay back many times over. |
| Tile source | **OpenFreeMap** | Free vector tiles, no API key, production-ready. Avoids the demo-tiles-not-for-production trap and the MapTiler signup. |
| Initial view | World view | Simplest default; specific area can be configured later. |
| Map controls | Standard: zoom, compass / reset-north, scale bar | Useful, learnable controls without overloading the first iteration. |
| Styling | **styled-components** | User preference. Co-locates styles with components, full TS typing. |
| Tests | **None this iteration** | Deferred — app shape is changing; tests would be churn. |
| Linting | Vite React-TS template default ESLint | Sane out of the box; Prettier optional later. |

## 5. Repository Layout (final shape after this iteration)

```
uvPoc/
├── package.json              # workspace root (devDeps only, no app code)
├── pnpm-workspace.yaml       # declares "frontend" and "backend" as workspaces
├── .gitignore
├── README.md
│
├── frontend/
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── index.html
│   └── src/
│       ├── main.tsx                  # React entry point
│       ├── App.tsx                   # Top-level full-screen layout
│       ├── components/
│       │   └── Map/
│       │       ├── Map.tsx           # Map component (uses useMap)
│       │       └── Map.styles.ts     # styled-components for map container
│       └── hooks/
│           └── useMap.ts             # MapLibre lifecycle hook (added in Step 5)
│
└── backend/
    └── package.json                  # placeholder; deps TBD when backend work begins
```

## 6. Architecture (Units)

Three small units, each with one clear responsibility.

### 6.1 `App.tsx` — top-level shell

- **Responsibility:** Full-screen layout. Renders `<Map />` to fill the viewport.
- **Depends on:** `<Map />`, a styled-components `<AppContainer>`.
- **State / logic:** none. Pure layout.

### 6.2 `components/Map/Map.tsx` — Map component

- **Responsibility:** Render a `<div>` that hosts the MapLibre canvas. Call `useMap` with that div's ref. After the map is ready, add the standard controls.
- **Depends on:** `useMap`, `maplibre-gl`, styled-components container from `Map.styles.ts`.
- **Props:** none for now. (Future: drone data, click handlers, etc.)

### 6.3 `hooks/useMap.ts` — MapLibre lifecycle hook (introduced in Step 5)

- **Responsibility:** Own the MapLibre `Map` instance lifecycle. Initialize on mount, destroy on unmount, return the instance and a `ready` flag.
- **Signature:**

  ```ts
  function useMap(
    containerRef: React.RefObject<HTMLDivElement>,
    options: { style: string; center: [number, number]; zoom: number }
  ): { map: maplibregl.Map | null; ready: boolean }
  ```

- **Why a hook (not React context):** Single map per page right now. Context adds complexity we don't yet need. Promote to context only when a sibling component (toolbar, side panel) needs to share the same instance.

## 7. Data Flow & Error Handling

### Data flow

There is no application data flow in this iteration — the map initializes once and stays static. Designing a real-time data flow now would be premature (YAGNI). It arrives in a later iteration as `services/` (UDP-bridge client), `state/` (store), and additional hooks like `useDrones`, `useGeofences`.

### Error handling

- **Map init failure** (e.g., bad tile URL, WebGL not supported): MapLibre emits an `error` event. For this iteration we log to console. User-visible error UI is a later concern.
- **No error boundaries yet** — one screen, one map, nothing to recover from gracefully. Add boundaries when there is meaningful application state to protect.

## 8. Incremental Step Plan

Each step is its own mini-iteration with its own checkpoint. After every step the user runs it, asks questions, and only then moves on.

| Step | Concept introduced | Deliverable |
|---|---|---|
| 1 | pnpm workspaces, monorepo basics | Empty monorepo skeleton: `frontend/` + `backend/` placeholder, root `package.json`, `pnpm-workspace.yaml`, `.gitignore` |
| 2 | Vite + React + TypeScript bootstrap | "Hello World" React app running with `pnpm --filter frontend dev` |
| 3 | styled-components basics | Full-screen app shell layout styled with styled-components |
| 4 | MapLibre + React integration via `useEffect` + ref | Bare MapLibre map (OpenFreeMap tiles, world view, no controls yet) |
| 5 | Custom hook pattern | Refactor map init into a reusable `useMap` hook |
| 6 | MapLibre controls API | Add zoom, compass / reset-north, scale-bar controls |

### Per-step rhythm

1. Explain what we're about to do and why — concepts, files, commands.
2. Implement the step (small, focused — usually 1–4 files).
3. User runs it and sees it working.
4. User asks questions; assistant explains, points to docs, shows alternatives.
5. User approves moving on, or pushes back to revise.

If a step turns out to be too big mid-way, it is split further.

## 9. Code-Style Conventions for This Project

- **Add explanatory comments** in code so the user can learn. Comment the *what* and *why* for non-obvious pieces (hooks, lifecycle, refs, MapLibre options, TypeScript generics, styled-components patterns, config files). Use JSDoc/TSDoc on functions, hooks, and components so the IDE shows tooltips. Don't comment trivially obvious lines.
- **Small focused files.** If a file grows past one clear responsibility, split it.
- **Named exports** for components and hooks (easier refactors).
- **Follow Vite React-TS defaults** for ESLint; add Prettier only if the user wants it later.

## 10. Definition of Done (this iteration)

- `pnpm install` at the repo root succeeds.
- `pnpm --filter frontend dev` opens a working map in the browser.
- The map fills the screen, shows OpenFreeMap world view tiles, and has working zoom, compass / reset-north, and scale-bar controls.
- No console errors.
- Code organized as described in §5 and §6 — small focused units with clear responsibilities.
- Each step's code includes learning-oriented comments per §9.

## 11. Future Work (informational, out of scope here)

- Drone markers updated at high frequency (per-drone marker layer, possibly a custom WebGL source for fleets).
- Flight paths, geofences, sensor footprints (MapLibre `Source` + `Layer` patterns).
- Mission planning UI (draw modes, geometry editing).
- Real-time data pipeline: backend UDP service → WebSocket bridge → frontend `services/` + state store.
- GIS layer integration.
- Multi-page navigation (React Router), auth, env config, error boundaries, telemetry.
- Test harness (Vitest + React Testing Library + Playwright).
- Build orchestration via Turborepo or Nx when CI build coordination becomes painful.
