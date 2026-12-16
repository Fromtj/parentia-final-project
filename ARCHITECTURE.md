# Architecture

## Layout

```
app/            Next.js routing only (thin files)
pages/          empty on purpose (blocks Next's Pages Router from reading src/pages)
proxy.ts        locale routing (Next 16 name for middleware)
src/app         FSD app layer: providers, layout compositions
src/pages       page composition
src/widgets     large interface blocks
src/features    user actions
src/entities    domain public APIs: schema, types, repository, service per entity
src/shared      api · config · constants · hooks · lib · schemas · styles · types · ui
```

**Difference from the spec:** the spec draws routes in `src/app/[locale]`. Next.js would then treat
`src/pages` (an FSD layer) as the Pages Router. Routing therefore lives in root `app/`, as the
Feature-Sliced Design guide for Next.js recommends. All FSD layer names are unchanged.

## Import rules (enforced by ESLint)

`app → pages → widgets → features → entities → shared`

1. Import only from layers below yours. Sibling slices never import each other.
2. Inside a slice use relative paths.
3. From outside use the slice's public API: `@/features/favorites`, never a deep path.
4. Two widgets that must be combined are composed one layer up (see `DashboardLayout`, which passes
   `NotificationCenter` into `DashboardHeader` as a prop).
5. Route files import from `src/pages` and `src/app` only, plus `shared/config`.

## Why schemas and the data layer are in `shared`

Entities reference each other (an application touches users, requests and services) and storage must
validate every collection. Keeping contracts in `shared/schemas` avoids entity-to-entity imports.
`src/entities/*` is the per-domain public API over them.

## Data flow

```
UI → useCollection(repository) → LocalStorage (validated with Zod)
UI → service (applicationService, reviewService, favoriteService, authService) → repositories
```

Replacing the backend later means rewriting `src/shared/api`. Repositories are synchronous today, so
call sites will need adjusting when they become async.

## Route files

```ts
const route = createRoute(SpecialistsPage, 'specialists'); // key in "titles"
export const generateMetadata = route.generateMetadata;
export default route.Page;
```

`createDetailsRoute` passes `id` to the view. Records created in the browser do not exist on the
server, so detail views must look them up on the client and render their own "not found" state.

## Client and server components

Anything reading data or the session is a client component. `useCollection` returns `undefined`
until storage has been read (render `LoadingState`); `useCurrentUser` returns `null` when signed out.
Never read `localStorage` directly; ESLint blocks it outside `shared/api/storage.ts`.
