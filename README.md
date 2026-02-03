# Monorepo: Shell + APAC App + CH App

Single repository with a **shell** application that shows **APAC App** or **CH App** based on **region**. Uses **runtime composition**: only the app for the current region is loaded at runtime (dynamic import), so each user gets one app chunk, not both. No Turborepo, no module federation. Uses **npm workspaces** and **Vite**; deployment is one build served by nginx.

## Structure

```
root/
  package.json          # workspaces: apps/*, packages/*
  tsconfig.json         # base TS config
  apps/
    apac-app/           # APAC region app (own package.json, Vite, React Router)
    ch-app/              # CH region app (own package.json, Vite, React Router)
    shell/               # Main app: builds and mounts APAC or CH app by region
  packages/
    config/             # Region and env config (getRegion, setRegion)
    utils/               # Shared utilities
    hooks/               # Shared React hooks (e.g. useRegion)
    ui/                  # UI primitives (Button, Card)
    components/          # Business components (CaseCard, AccountSummary)
```

## Requirements

- **Node**: >= 18 (see `.nvmrc`)
- **Package manager**: npm

## Setup

```bash
npm install
```

## Scripts (from root)

| Script       | Description                          |
|-------------|--------------------------------------|
| `npm run dev` | Run shell in dev (region-based app)  |
| `npm run build` | Build shell for production          |
| `npm run dev:apac-app` | Run APAC app alone on port 3001     |
| `npm run dev:ch-app` | Run CH app alone on port 3002     |
| `npm run build:apac-app` | Build APAC app standalone             |
| `npm run build:ch-app` | Build CH app standalone             |

## Region & runtime composition

- **Runtime**: set `window.__REGION__ = 'apac'` or `'ch'` before the app loads (e.g. from a config script or backend-injected script). The shell then **dynamically imports** only that app’s chunk (`apac-app.js` or `ch-app.js`), so the other app’s code is never loaded.
- **Build time** (optional): set `VITE_REGION=apac` or `VITE_REGION=ch` when building to fix the default; the chosen app is still loaded at runtime via dynamic import.

Default is `apac` if unset. Benefits of this approach: smaller payload per user, true runtime choice, no module federation.

## Deployment

1. Build: `npm run build` (builds the shell, which bundles APAC app and CH app).
2. Output: `apps/shell/dist/`.
3. Serve with nginx (see `nginx.conf.example`): point `root` to that directory and use `try_files` for SPA fallback.

One artifact, one nginx server; region chosen at runtime or via build-time env.

**Setting region in production**: Inject a script before the app loads that sets `window.__REGION__ = 'apac'` or `'ch'` (e.g. from your backend or a small `/config.js` that nginx serves from different paths per region). Alternatively build once per region with `VITE_REGION=apac npm run build` and deploy the matching artifact per environment.

## App independence

- **APAC app** (`apac-app`) and **CH app** (`ch-app`) have their own `package.json`, `vite.config.ts`, and `index.html`. They can be developed and run in isolation (`npm run dev:apac-app`, `npm run dev:ch-app`).
- They do not depend on each other; they only depend on `@repo/*` packages.
- The shell depends on `@repo/apac-app` and `@repo/ch-app` and renders one or the other by region, so there are no runtime conflicts between the two apps.
