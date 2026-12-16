# PARENTIA — PROJECT SPECIFICATION

**Project:** Parentia  
**Type:** Frontend-only web platform prototype  
**Framework:** Next.js, React, TypeScript  
**Architecture:** Feature-Sliced Design (FSD)  
**Styling:** Tailwind CSS  
**Validation:** Zod  
**Deployment:** GitHub + Vercel  
**Languages:** Russian (RU) and English (EN)

---

# 1. PROJECT OVERVIEW

## 1.1. About Parentia

Parentia is a two-sided platform that connects parents with childcare, education, and child development professionals.

The platform allows parents to find specialists, publish requests, communicate their needs, and review professional profiles.

Specialists can create professional profiles, publish multiple services, discover parent requests, and submit applications.

Parentia also provides a shared community space and an activities catalog featuring workshops, festivals, seminars, training sessions, and other events.

## 1.2. Main Objectives

- Connect parents with qualified professionals.
- Make discovering and comparing specialists convenient.
- Allow specialists to promote their services.
- Provide a structured application and offer system.
- Create a community for parents and professionals.
- Present relevant activities and events.
- Provide a clear and accessible user experience.

## 1.3. Important Implementation Principle

**The current project is a frontend-only functional prototype.**

There is no backend, database server, or real API integration.

All functionality must be demonstrated on the frontend using:

- Mock data.
- React state.
- LocalStorage.
- Simulated authentication.
- Client-side CRUD operations.
- Zod form validation.

The prototype must demonstrate how the future real platform is expected to work.

Do not present simulated functionality as a real production service.

The architecture should remain organized and maintainable so that a backend can be integrated in the future without rewriting the entire application.

---

# 2. TECHNOLOGY STACK

- Next.js — App Router.
- React.
- TypeScript — strict mode.
- Tailwind CSS.
- Zod — validation and schema definitions.
- React Hook Form — form management, integrated with Zod.
- Feature-Sliced Design — project architecture.
- LocalStorage — local persistence.
- Lucide React — icons.
- Framer Motion — subtle animations where appropriate.
- next-intl or an agreed equivalent — RU/EN localization.

Use compatible stable package versions.

Do not introduce unnecessary libraries or duplicate solutions for the same task.

---

# 3. ARCHITECTURE — FEATURE-SLICED DESIGN

Use Feature-Sliced Design consistently.

The Next.js App Router is responsible for routing and route-level composition. FSD organizes the application logic and reusable modules.

Proposed structure:

src/
  app/
    [locale]/
      (public)/
      (auth)/
      dashboard/
    globals.css
    layout.tsx

  pages/
    home/
    specialists/
    specialist-details/
    opportunities/
    opportunity-details/
    activities/
    activity-details/
    community/
    community-group/
    discussion-details/
    about/
    contact/
    login/
    register/
    dashboard/

  widgets/
    header/
    footer/
    dashboard-sidebar/
    dashboard-header/
    notification-center/
    specialist-card/
    opportunity-card/
    activity-card/
    community-preview/

  features/
    authentication/
    registration/
    role-switch/
    search-specialists/
    filter-specialists/
    search-opportunities/
    filter-opportunities/
    create-request/
    create-service/
    applications/
    favorites/
    reviews/
    community-posts/
    comments/
    activity-registration/
    profile-editing/
    notifications/
    language-switch/

  entities/
    user/
    parent/
    specialist/
    service/
    request/
    application/
    review/
    favorite/
    activity/
    community/
    notification/

  shared/
    ui/
    lib/
    api/
    hooks/
    types/
    schemas/
    constants/
    config/
    styles/
    assets/

This is the initial structure. The integrator may adjust individual segments when technically necessary, but all contributors must follow the same architecture.

Architecture rules:

- app — Next.js routing, layouts, providers, and global configuration.
- pages — page-level composition.
- widgets — large reusable interface blocks.
- features — user actions and business functionality.
- entities — domain models and related UI.
- shared — reusable UI, utilities, configuration, and infrastructure.

Do not create an unstructured global components folder.

Use public APIs (index.ts) for FSD slices where appropriate.

Avoid circular imports and cross-layer dependency violations.

---

# 4. DESIGN SYSTEM AND VISUAL DIRECTION

## 4.1. Design Concept

Parentia uses a **Warm Editorial / Contemporary Editorial** visual direction.

The interface should feel:

- Modern.
- Warm.
- Calm.
- Professional.
- Welcoming.
- Natural.
- Trustworthy.
- Visually refined.

The design should combine editorial aesthetics with practical product usability.

Do not make the website excessively abstract, decorative, childish, or overly minimalistic.

Do not imitate another website directly. Use the previously supplied visual references as inspiration for the overall visual language.

## 4.2. Color Palette

Initial design-token suggestions:

- Warm ivory: #F7F4EE
- Soft beige: #D8C5B3
- Muted sage: #A7AA96
- Olive: #85835A
- Terracotta: #C47D50
- Warm taupe: #B8A18D
- Dark text: #35352F
- Secondary text: #77756D
- White: #FFFFFF

These values are starting points. Establish final tokens consistently in the global theme.

Use light backgrounds, muted accent colors, and sufficient contrast.

Avoid excessive saturated colors, neon colors, and unnecessary gradients.

## 4.3. Typography

Use an elegant serif typeface for large editorial headings and a clean sans-serif typeface for body text, forms, navigation, and UI elements.

Typography should establish a clear hierarchy.

Avoid excessively large headings that push useful content below the fold.

## 4.4. Visual Elements

- Natural, authentic photography related to families, education, childcare, and professional development.
- Soft organic shapes used selectively.
- Balanced whitespace.
- Subtle shadows.
- Moderate rounded corners.
- Refined card layouts.
- Clear buttons and form controls.
- Consistent iconography.
- Subtle transitions and hover states.

Do not use random decorative elements without a purpose.

## 4.5. Responsive Design

The application must work on:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

Navigation, filters, forms, cards, and dashboard sidebars must adapt to smaller screens.

Mobile filters should use a drawer or another appropriate compact layout.

---

# 5. USER ROLES AND AUTHENTICATION

Parentia supports two roles:

1. Parent.
2. Specialist.

A single account can have both roles.

## 5.1. Registration

The user first chooses:

- Parent.
- Specialist.
- Both.

After role selection, the corresponding registration and onboarding forms appear.

Common account information:

- Full name.
- Email.
- Phone.
- Password.
- Password confirmation.
- Optional profile photo.
- Acceptance of Terms and Privacy Policy.

## 5.2. Parent Onboarding

Sections:

1. Personal information.
2. Family needs.
3. Child age group and preferences.
4. Desired services.
5. Schedule and budget preferences.
6. Contact preferences.

Do not require a child's full name, photograph, or precise home address.

## 5.3. Specialist Onboarding

Sections:

1. Personal information.
2. Professional information.
3. Main specialization.
4. Education and qualifications.
5. Experience and skills.
6. Languages.
7. Services.
8. Availability and work format.
9. Contact preferences.
10. Profile preview.

A specialist can publish multiple services under one profile.

Each service has its own description, price, unit, age groups, schedule, and format.

## 5.4. Role Switching

Users with both roles can switch between Parent and Specialist workspaces.

Switching roles must not delete or overwrite role-specific information.

A user can add a second role later.

## 5.5. Demo Authentication

Authentication is simulated on the frontend.

Use LocalStorage to preserve the demo session.

Do not claim that real password recovery, email verification, or secure server authentication exists.

---

# 6. PUBLIC PAGES

All public pages must support RU/EN localization.

Main navigation:

- Home.
- Specialists.
- Opportunities.
- Activities.
- Community.
- About.

Also include language switching and Login / Sign Up or the authenticated user's profile entry.

## 6.1. Home

Route: /[locale]

Sections:

1. Header.
2. Hero section with an editorial image and introduction.
3. Two primary actions:
   - Find a Specialist.
   - Offer Your Services.
4. Categories.
5. Featured Specialists.
6. Latest Opportunities.
7. Activities.
8. Community Preview.
9. How Parentia Works.
10. Footer.

The hero should be visually engaging but must not become an oversized, impractical search screen.

## 6.2. Specialists

Route: /[locale]/specialists

Features:

- Search.
- Category filters.
- Specialization filters.
- Child age filters.
- Experience.
- Price range.
- Work format.
- Schedule.
- Location.
- Education.
- Rating.
- Availability.
- Sorting.
- Active filter chips.
- Reset filters.
- Result count.
- Pagination or Load More.

Specialist cards contain:

- Photo.
- Name.
- Main specialization.
- Short description.
- Experience.
- Education or qualification.
- Price.
- Rating and review count.
- Availability.
- Favorite action.
- View Profile action.

## 6.3. Specialist Details

Route: /[locale]/specialists/[id]

Display:

- Full profile.
- Main specialization.
- Biography and professional approach.
- Education.
- Qualifications.
- Experience.
- Services and prices.
- Schedule.
- Work format.
- General location.
- Reviews.
- Similar specialists.
- Contact options according to privacy settings.

The profile owner sees management actions instead of an application button.

## 6.4. Opportunities

Route: /[locale]/opportunities

An opportunity is a parent-created request for a professional.

Features:

- Search.
- Category and specialization filters.
- Child age group.
- Budget.
- Schedule.
- Work format.
- Location.
- Start date.
- Experience and education requirements.
- Sorting.
- Status filters.
- Reset filters.
- Result count.

Cards contain:

- Title.
- Category.
- Specialization.
- Child age group.
- Short description.
- Schedule.
- Format.
- General location.
- Budget.
- Publication date.
- Status.

## 6.5. Opportunity Details

Route: /[locale]/opportunities/[id]

Display the full request, requirements, conditions, schedule, format, general location, budget, and publication date.

Specialists can submit applications.

The owner sees Edit, Pause, Resume, Close, and Delete actions instead.

## 6.6. Activities

Route: /[locale]/activities

Categories include:

- Festivals.
- Fairs.
- Workshops.
- Training sessions.
- Seminars.
- Meetings.
- Educational events.

Features:

- Search.
- Category filters.
- Date filters.
- Format filters.
- City filters.
- Sorting by upcoming date or publication date.
- Activity details.
- Demo registration.
- My Activities section in Dashboard.

Activity registration must be saved locally.

## 6.7. Community

Route: /[locale]/community

A shared community for parents and specialists.

Features:

- Discussion feed.
- Thematic groups.
- Search.
- Category filters.
- Create discussion.
- Comments.
- Replies.
- Edit and delete own posts.
- Discussion details.
- Author profiles.

No private messaging system in the MVP.

Moderation is not a real service; any report or moderation functionality must be clearly simulated.

## 6.8. About

Route: /[locale]/about

Sections:

- About Parentia.
- Mission.
- Platform purpose.
- Who Parentia is for.
- How the platform works.
- Benefits.
- Values.
- CTA sections for parents and specialists.

## 6.9. Contact

Route: /[locale]/contact

Contact form:

- Name.
- Email.
- Subject.
- Message.

Use Zod validation.

Form submission is simulated and stored locally.

Only display real contact details or social links when provided by the project owner.

---

# 7. DASHBOARD

The Dashboard is a separate application area with its own sidebar and header.

It must not reuse the public website's main navigation as its primary navigation.

## 7.1. Parent Dashboard

Sections:

- Overview.
- My Requests.
- Received Applications.
- My Applications.
- Favorites.
- Reviews.
- Family Information.
- Profile.
- Settings.

Overview includes:

- Active requests.
- Received applications.
- Favorites.
- Recent activity.
- Quick actions.

## 7.2. Specialist Dashboard

Sections:

- Overview.
- My Services.
- Browse Opportunities.
- My Applications.
- Received Offers.
- Favorites.
- Reviews.
- Profile.
- Settings.

Overview includes:

- Published services.
- Active applications.
- Received offers.
- Rating.
- Recent activity.
- Quick actions.

## 7.3. Common Dashboard Features

- Sidebar navigation.
- Responsive mobile sidebar.
- User profile menu.
- Language switch.
- Role switcher.
- Notification center.
- Profile editing.
- Privacy settings.
- Logout.

Notifications are demo events stored locally, not real-time notifications.

---

# 8. APPLICATIONS, REVIEWS, AND FAVORITES

## 8.1. Applications

Two application directions:

- Specialist applies to a parent's request.
- Parent sends an offer to a specialist for a service.

Application data should include:

- Sender ID.
- Receiver ID.
- Publication ID.
- Publication type.
- Message.
- Proposed price.
- Availability or schedule.
- Relevant experience or needs.
- Contact-sharing preferences.
- Status.
- Created date.
- Updated date.

Statuses:

- Pending.
- Accepted.
- Rejected.
- Withdrawn.

Rules:

- Prevent duplicate applications from the same user to the same publication.
- A user cannot apply to their own publication.
- Pending applications can be withdrawn by their sender.
- The receiver can accept or reject.
- Accepted applications expose only contact methods that the relevant users agreed to share.
- Keep application history even when a publication is closed.

## 8.2. Reviews

- Rating from 1 to 5.
- Text review.
- Author.
- Date.
- Related application.
- Edit and delete by author.
- Dynamically calculated average rating.
- No self-reviews.

Reviews should only be available after an accepted collaboration has been marked completed.

For the demo, completion must be represented explicitly in the application/collaboration state. Do not allow reviews simply because an application was accepted.

## 8.3. Favorites

Users can save:

- Specialists.
- Opportunities.

Features:

- Add/remove favorite.
- Favorite state on cards.
- Favorites dashboard.
- Sorting and filtering.
- Local persistence.

Prevent saving one's own publication or profile.

---

# 9. SETTINGS

Route: /[locale]/dashboard/settings

Common settings:

- Language.
- Account information.
- Profile settings.
- Privacy.
- Notification preferences.
- Role management.
- Add another role.
- Logout.
- Delete demo account.

Subsections:

- /settings/profile
- /settings/privacy
- /settings/notifications

All changes are stored locally.

Password changes and account deletion are simulated frontend operations.

---

# 10. DATA MODELS AND ZOD

Create a shared, consistent data contract before parallel development.

Required entities:

- User.
- ParentProfile.
- SpecialistProfile.
- Service.
- Request.
- Application.
- Review.
- Favorite.
- Activity.
- ActivityRegistration.
- CommunityGroup.
- Discussion.
- Comment.
- Notification.
- ContactMessage.

Rules:

- Use TypeScript strict mode.
- Define schemas using Zod.
- Derive TypeScript types from schemas using z.infer.
- Reuse shared enums and constants.
- Validate forms and important local data mutations.
- Provide localized RU/EN validation messages.
- Avoid duplicate or conflicting definitions.
- Do not independently redefine shared models inside individual features.

The integrator must define and distribute the final shared schemas and contracts before other contributors implement dependent functionality.

---

# 11. MOCK DATA AND LOCAL STORAGE

The application must use a unified data layer.

Create:

- Central mock data.
- LocalStorage service.
- Storage keys/constants.
- CRUD utilities.
- Demo authentication service.
- Data initialization and migration/version handling where necessary.

Requirements:

- Initialize demo data predictably.
- Persist user-created and edited records.
- Avoid overwriting user changes on every reload.
- Handle missing or malformed LocalStorage data safely.
- Use stable IDs.
- Keep relationships between entities consistent.
- Provide reset-demo-data functionality for development if appropriate.

Important limitation:

LocalStorage belongs to the current browser and device. It does not synchronize data between users or devices.

Do not store real sensitive child information in the demo.

---

# 12. ROUTING

Use consistent locale-prefixed routes.

Public routes:

- /[locale]
- /[locale]/specialists
- /[locale]/specialists/[id]
- /[locale]/opportunities
- /[locale]/opportunities/[id]
- /[locale]/activities
- /[locale]/activities/[id]
- /[locale]/community
- /[locale]/community/groups/[id]
- /[locale]/community/discussions/[id]
- /[locale]/about
- /[locale]/contact

Authentication routes:

- /[locale]/login
- /[locale]/register
- /[locale]/onboarding/parent
- /[locale]/onboarding/specialist

Dashboard routes:

- /[locale]/dashboard
- /[locale]/dashboard/requests
- /[locale]/dashboard/applications
- /[locale]/dashboard/received
- /[locale]/dashboard/favorites
- /[locale]/dashboard/reviews
- /[locale]/dashboard/family
- /[locale]/dashboard/services
- /[locale]/dashboard/opportunities
- /[locale]/dashboard/activities
- /[locale]/dashboard/profile
- /[locale]/dashboard/settings
- /[locale]/dashboard/settings/profile
- /[locale]/dashboard/settings/privacy
- /[locale]/dashboard/settings/notifications
- /[locale]/dashboard/requests/create
- /[locale]/dashboard/services/create
- /[locale]/dashboard/applications/[id]

The route table must be finalized before parallel implementation. Avoid conflicting route ownership.

---

# 13. LOCALIZATION

Languages:

- Russian.
- English.

Requirements:

- Consistent language switcher.
- Localized navigation.
- Localized page content.
- Localized forms and validation errors.
- Localized statuses and labels.
- No mixed-language UI.
- Persist selected language locally or through the locale route.

Do not hardcode user-facing strings throughout components.

Use shared translation dictionaries or the agreed localization solution.

---

# 14. INTERACTION AND UX REQUIREMENTS

Every visible interactive control must have a meaningful action.

Examples:

- Buttons must work.
- Forms must validate and submit.
- Search must filter results.
- Filters must affect the catalog.
- Sorting must change ordering.
- Favorites must toggle and persist.
- Forms must show success/error states.
- Dashboard actions must update the relevant records.
- Navigation must lead to valid pages.
- Modal and drawer controls must open and close.
- Delete actions must require confirmation.

Provide:

- Loading states where appropriate.
- Empty states.
- Error states.
- Success feedback.
- Disabled states.
- Responsive interaction patterns.

Do not leave decorative controls pretending to be functional.

---

# 15. GITHUB AND VERCEL DEPLOYMENT

The project will be maintained in a GitHub repository and deployed using Vercel.

Deployment is part of the project requirements, not an optional future task.

## GitHub

- Use one shared repository.
- Keep the main branch stable.
- Use separate feature branches for parallel work.
- Use meaningful commit messages.
- Do not overwrite other contributors' changes.
- Integrate changes through controlled merges.
- Keep shared contracts and configuration under integrator ownership.

## Vercel

The application must be compatible with Vercel deployment.

Requirements:

- Correct Next.js production build.
- No local-only runtime assumptions.
- No reliance on a locally running backend.
- Correct route handling for locale-prefixed pages.
- No missing assets or invalid imports.
- No TypeScript errors.
- No ESLint errors.
- Correct environment configuration if any variables are introduced.
- Production build must complete successfully.

LocalStorage-dependent functionality must only access browser storage in client-side execution. Avoid accessing window or localStorage during server rendering.

The integrator is responsible for preparing the repository for deployment and verifying the production build.

Final deployment workflow:

1. Push the completed project to GitHub.
2. Connect the repository to Vercel.
3. Configure the appropriate Next.js project settings.
4. Deploy.
5. Verify the deployed website.
6. Test public routes, localization, and core frontend interactions.

Do not expose secrets or private credentials in the repository.

---

# 16. CODE QUALITY

- TypeScript strict mode.
- Reusable components.
- Clear naming.
- No unnecessary duplication.
- No `any` unless explicitly justified.
- No unexplained type assertions.
- No unused variables or imports.
- No console errors.
- No broken routes.
- No placeholder buttons without behavior.
- Avoid unnecessary comments in code.
- Keep components focused and reasonably sized.
- Follow FSD dependency rules.

Required checks before integration:

- npm run lint
- npm run typecheck
- npm run build

If a script does not exist, configure it appropriately.

---

# 17. TEAM DISTRIBUTION — FOUR WORKSPACES

All contributors work on the same Parentia project and follow this specification.

## Contributor 1 — Foundation and Integration

Responsible for:

- Project setup.
- Next.js configuration.
- FSD architecture.
- Shared UI Kit.
- Design tokens.
- Shared types.
- Zod schemas.
- Mock data.
- LocalStorage infrastructure.
- Shared layouts.
- Routing conventions.
- Final integration.
- Build and deployment readiness.

Contributor 1 owns shared contracts and resolves integration conflicts.

## Contributor 2 — Public Platform

Responsible for:

- Home.
- Specialists catalog.
- Specialist details.
- Opportunities catalog.
- Opportunity details.
- Search and filters.
- Public navigation integration.

## Contributor 3 — Dashboard

Responsible for:

- Parent Dashboard.
- Specialist Dashboard.
- Request management.
- Service management.
- Applications and offers.
- Favorites.
- Reviews.
- Profile editing.
- Settings.
- Notifications UI.

## Contributor 4 — Community and Content

Responsible for:

- Community.
- Groups.
- Discussions.
- Comments.
- Activities.
- Activity details.
- Activity registration.
- About.
- Contact.

Each contributor must receive the same shared contracts, design tokens, and architecture rules.

No contributor may independently redefine shared entities or global design decisions.

---

# 18. FINAL PROJECT GOAL

Deliver a coherent, responsive, visually polished, frontend-only Parentia prototype.

The final application should demonstrate the essential workflows of a future real platform:

- Registration and role selection.
- Parent and Specialist workspaces.
- Profile creation.
- Service publication.
- Request publication.
- Specialist discovery.
- Applications and offers.
- Favorites.
- Reviews.
- Community discussions.
- Activity registration.
- Settings and localization.

All major features must work within the browser using mock data and LocalStorage.

The project must be ready for GitHub repository management and successful Vercel deployment.

**Priority: A complete, coherent, working product experience over isolated pages or unfinished decorative UI.**