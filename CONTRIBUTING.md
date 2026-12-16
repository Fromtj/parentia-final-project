# Contributing

## Branches

`main` (always builds) · `feature/foundation` · `feature/public-platform` · `feature/dashboard` ·
`feature/community-content`. Each workspace uses its own branch and its own clone, never a shared folder.

## Commits

`type(scope): summary`, types: feat, fix, refactor, style, docs, test, chore.
Example: `feat(specialists): add price filter`.

## Integration

1. `git fetch && git merge origin/main` (no force push, no rewriting shared history).
2. `npm run check` must pass.
3. Open a pull request to `main`; owner 1 reviews and merges, one at a time.

## Files that need owner 1 approval

`package.json`, lockfile, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `proxy.ts`,
`app/**`, `src/app/**`, `src/shared/**` (except your translation file), `src/entities/**`,
and all `*.md` in the root. Need a change? Open a separate small pull request describing it.

## Ownership

See ROUTES.md. Stay inside your slices.

## Translations

`src/shared/config/i18n/messages/{ru,en}/` has one file per maintainer: `public.json` (2),
`dashboard.json` (3), `community.json` (4), `common.json` (1).
Use one top-level namespace per feature, unique across files, and add both languages together:

```json
{ "specialistsCatalog": { "title": "…" } }
```

```ts
const t = useTranslations('specialistsCatalog');
```

`npm test` fails when ru and en keys differ. No literal user-facing strings in components.
The brand name "Parentia" is the one exception.

## Definition of done

Works in RU and EN, at 360px and desktop; loading, empty, error and success states; every control
does something; deletes use `ConfirmDialog`; the placeholder is removed; `npm run check` passes.

## Brief for a new workspace

> You are Contributor N on Parentia. Read PROJECT_SPEC.md, ARCHITECTURE.md, ROUTES.md, DATA_CONTRACTS.md,
> DESIGN_SYSTEM.md and CONTRIBUTING.md. Work only in the slices owned by N, on your feature branch.
> Do not redefine shared models or design tokens. Finish with `npm run check`.
