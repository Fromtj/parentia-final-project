# Routes and ownership

Owners: **1** Foundation · **2** Public platform · **3** Dashboard · **4** Community and content.
All paths are prefixed with `/ru` or `/en`. Path constants: `src/shared/constants/routes.ts`.
The route files already exist. Edit the view in `src/pages/*`, not the route file.

| Route | View (`src/pages/…`) | Owner |
|---|---|---|
| `/` | home | 2 |
| `/specialists`, `/specialists/[id]` | specialists, specialist-details | 2 |
| `/opportunities`, `/opportunities/[id]` | opportunities, opportunity-details | 2 |
| `/activities`, `/activities/[id]` | activities, activity-details | 4 |
| `/community`, `/community/groups/[id]`, `/community/discussions/[id]` | community, community-group, discussion-details | 4 |
| `/about`, `/contact` | about, contact | 4 |
| `/login`, `/register`, `/onboarding/*` | login, register, onboarding | 1 (see DECISIONS.md) |
| `/ui-kit` | ui-kit | 1 |
| `/dashboard/activities` | dashboard-activities | 4 |
| every other `/dashboard/**` | dashboard | 3 |

`/dashboard/applications` lists what the user **sent**; `/dashboard/received` what they **received**.
The same routes serve both roles and follow `user.activeRole`.
`/dashboard/favorites|reviews|family|services|requests|opportunities` are shown in the sidebar by role;
the view itself must also handle a role that should not see it.

## Slice ownership

| Owner | widgets | features |
|---|---|---|
| 1 | header, footer, dashboard-sidebar, dashboard-header | authentication, registration, role-switch, language-switch, favorites |
| 2 | specialist-card, opportunity-card | search-specialists, filter-specialists, search-opportunities, filter-opportunities, submit-application |
| 3 | notification-center | create-request, create-service, applications, reviews, profile-editing, notifications |
| 4 | activity-card, community-preview | community-posts, comments, activity-registration |

`submit-application` (apply / send offer form on public detail pages) is separate from
`applications` (managing them in the dashboard), so 2 and 3 never edit the same slice.

## Cross-owner dependencies

- 3 (`/dashboard/opportunities`, favorites) reuses `opportunity-card` and `specialist-card` from 2.
  2 should publish them first, with props `{ request }` and `{ profile }`.
- 2 (home) reuses `activity-card` and `community-preview` from 4, props `{ activity }` and none.
