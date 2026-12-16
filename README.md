# Parentia

Frontend-only prototype connecting parents with childcare and education professionals. RU / EN.
There is no backend: data lives in this browser's LocalStorage and authentication is simulated.

## Run

Node 20.9+ (22 recommended).

```bash
npm ci
npm run dev        # http://localhost:3000
npm run check      # lint, typecheck, test, build
```

Demo accounts are on `/ru/login`. Component showcase: `/ru/ui-kit`.

## Documents

PROJECT_SPEC.md (source of truth) · ARCHITECTURE.md · ROUTES.md · DATA_CONTRACTS.md ·
DESIGN_SYSTEM.md · CONTRIBUTING.md · DEPLOYMENT.md · DECISIONS.md

No environment variables are needed, so there is no `.env.example`.
