# Data contracts

Source of truth: `src/shared/schemas`. Types (`src/shared/types`) are all `z.infer`. Enums:
`src/shared/constants/enums.ts`. Only owner 1 changes these.

## Conventions

- **IDs:** `<prefix>_<uuid or slug>`: usr, par, spc, svc, req, app, rev, fav, act, reg, grp, dsc, cmt, ntf, msg.
- **Dates:** ISO 8601 UTC strings; date-only fields are `YYYY-MM-DD`.
- **Price:** `{ amount: integer in whole units, currency: TJS|RUB|USD, unit: hour|session|day|month }`.
- **Ownership:** `ownerId`, `authorId`, `senderId`, `userId` are always `User.id`.
- **ContentText:** `string | { ru, en }`. Seed data is bilingual, user input is a string. Always render
  with `pickText(value, locale)`. When an edit form saves a record it stores plain strings.
- **Pagination:** `paginate(items, page)` → `{ items, total, page, pageCount }`, 9 per page.

## Entities and relations

```
User 1─0..1 ParentProfile            User 1─0..1 SpecialistProfile
User 1─* Service (ownerId)           User 1─* Request (ownerId)
Application → sender, receiver, publication (Request or Service)
Review → application, author, target user
Favorite → user + SpecialistProfile.id | Request.id
ActivityRegistration → activity, user
Discussion → group, author           Comment → discussion, author, parentComment?
Notification → user                  ContactMessage (standalone)
```

`Service` belongs to the specialist's **user**: query with `ownerId === profile.userId`.

## Domain rules (implemented in `shared/api`, covered by `tests/data.test.ts`)

| Rule | Where |
|---|---|
| Role "specialist" applies to requests; "parent" sends offers on services | applicationService.create |
| One application per sender per publication, whatever its status | applicationService.create |
| No applying to own or non-active publications | applicationService.create |
| Receiver accepts/rejects, sender withdraws; only while pending | applicationService |
| Accepting starts a collaboration; only the parent marks it completed | applicationService.complete |
| Contacts visible only when accepted and consented, per side | applicationService.visibleContacts |
| Parent reviews specialist once per completed collaboration; author edits/deletes | reviewService |
| Ratings are computed, never stored | reviewService.ratingFor |
| No favoriting own profile or request | favoriteService.toggle |
| Publication status (active/paused/closed) is independent of application status | schemas |
| Deleting a publication keeps applications (`publicationTitle` snapshot) | schema |

Services throw `DomainError`; show `t(\`errors.${error.code}\`)`.

Simple CRUD (own requests, services, profiles, discussions, comments, registrations) goes through
the repositories: the caller supplies `createdAt`/`updatedAt` and **must check ownership**. Also apply
privacy flags when rendering: `privacy.showProfileInCatalog`, `showPhone`, `showEmail`.

## Forms

| Form | Schema |
|---|---|
| Registration / login | registrationSchema, loginSchema |
| Onboarding | parentOnboardingSchema, specialistOnboardingSchema (services saved separately) |
| Service / request | serviceFormSchema, requestFormSchema |
| Application / review | applicationFormSchema, reviewFormSchema |
| Discussion / comment | discussionFormSchema, commentFormSchema |
| Contact | contactMessageFormSchema |
| Profile / settings / password | profileEditSchema, settingsSchema, passwordChangeSchema |

Pattern: `src/pages/ui-kit/ui/FormExample.tsx`. Error messages are `validation.*` keys translated by
`FormField`. Number inputs need `register(name, { valueAsNumber: true })`. For schemas with transforms
use `useForm<z.input<S>, unknown, z.output<S>>`.

## Storage

Keys: `parentia:db:<collection>`, `parentia:session`, `parentia:meta`. Each collection is seeded only
if missing or not an array (the bad value is copied to `<key>:corrupted`). Records that fail their
schema are skipped on read **and dropped on the next write to that collection**. So when changing a
schema, bump `DATA_VERSION` and add a migration in `shared/api/init.ts`.
Data does not synchronise between browsers or devices.

Seed: 6 users (demo logins `usr_parent`, `usr_specialist`, `usr_both`), 2 parent and 5 specialist
profiles, 5 services, 3 requests, 2 applications, 1 review, 3 activities, 2 groups, 1 discussion,
1 comment, 2 notifications. All fictional.
