# uvPoc — C2/HMI Drone POC

Personal proof-of-concept for a Command & Control / Human-Machine Interface
system to operate drones. Used to learn the architecture and tech stack
incrementally.

## Structure

This is a pnpm-workspaces monorepo.

- `frontend/` — React + TypeScript + Vite + MapLibre map UI.
- `backend/` — Placeholder for a future Node.js/TypeScript service.
- `docs/superpowers/` — design specs and implementation plans.

## Getting started

```bash
# Install all workspace dependencies (run at repo root).
pnpm install

# Start the frontend dev server.
pnpm dev:frontend
```

The dev server prints a localhost URL (typically http://localhost:5173).
