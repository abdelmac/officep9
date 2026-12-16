# Ennearock Starter — Development TODO

Legend: `[x]` done and verified · `[ ]` not done · *(note)* = status detail

Verification so far: `npm run lint` ✅ · `npm run typecheck` ✅ · `npm run build` ✅ · production-server smoke test of routes/redirects/headers ✅ (with placeholder Supabase credentials).
Flows marked **needs live test** are implemented but must be exercised against a real Supabase project before checking.

---

## PHASE 1 — PROJECT FOUNDATION

- [x] Verify Next.js + TypeScript setup *(Next 16.4.6, React 19.3, App Router, `src/` dir, Cache Components + React Compiler)*
- [x] Verify Tailwind CSS configuration *(Tailwind v4, design tokens in `globals.css`)*
- [x] Review project folder structure *(documented in README)*
- [x] Organize reusable components *(`components/ui`, `components/auth`, `components/dashboard`)*
- [x] Configure environment variables *(zod-validated in `lib/env.ts`)*
- [x] Create `.env.example`
- [x] Configure ESLint and TypeScript strictness *(`strict`, `noUncheckedIndexedAccess`, `noFallthroughCasesInSwitch`, `noImplicitOverride`)*
- [x] Set up reusable error handling *(`ActionState`, `authErrorMessage`, structured `logger`)*
- [x] Create loading and error pages *(`loading`, `error`, `global-error`, `not-found`)*
- [x] Add project documentation *(README)*
- [ ] Verify Git repository configuration *(repo initialised, `.gitignore` excludes `.env*` except `.env.example`; no commits or remote yet)*

## PHASE 2 — AUTHENTICATION

- [x] Configure Supabase browser client
- [x] Configure Supabase server client
- [x] Implement secure session refresh using the current Supabase/Next.js SSR approach *(`src/proxy.ts` + `getClaims()`)*
- [x] Implement email/password signup *(live-tested 2026-12-01)*
- [x] Implement login *(live-tested: unconfirmed email refused, wrong password refused)*
- [x] Implement logout
- [x] Implement email confirmation callback *(`/auth/confirm` token_hash path live-tested; reused link → `/auth/error`; PKCE `code` path from the real email not yet clicked)*
- [x] Implement forgot-password flow
- [x] Implement reset-password flow *(old password refused, new one works)*
- [x] Protect dashboard routes *(proxy + `requireUser()` in DAL)*
- [x] Redirect unauthenticated users to login *(preserves `?next=`)*
- [x] Redirect authenticated users appropriately
- [x] Display authentication errors clearly *(mapped messages, field-level errors)*
- [x] Add authentication loading states
- [x] Validate authentication forms *(zod, server-side)*
- [x] Test authentication flows end to end *(Playwright run against real Supabase, 2026-12-01; not yet committed as automated tests — Phase 11)*

## PHASE 3 — USER PROFILES AND ONBOARDING

- [x] Create a `profiles` table linked to Supabase Auth users *(migration applied 2026-11-29)*
- [x] Create database migrations *(`supabase/migrations/`)*
- [x] Configure Row Level Security policies *(own-row select/update + column grants; 20/20 live checks 2026-12-01)*
- [x] Automatically create profiles for new users *(`on_auth_user_created` trigger + backfill)*
- [x] Create onboarding page *(`/onboarding`, dashboard redirects there until done)*
- [x] Collect basic user information *(full name)*
- [x] Implement profile editing *(`/dashboard/settings`)*
- [ ] Implement account settings
- [ ] Implement avatar upload using Supabase Storage
- [x] Track onboarding completion *(`profiles.onboarded_at`)*
- [ ] Add account deletion functionality
- [x] Test profile ownership and access restrictions *(live script: cross-user read/update denied, id/created_at not writable, no insert/delete, anon denied)*

## PHASE 4 — DASHBOARD AND UI SYSTEM

- [ ] Create reusable dashboard layout *(basic header layout exists)*
- [ ] Build sidebar navigation
- [ ] Build top navigation bar *(basic version exists)*
- [ ] Build mobile-responsive navigation
- [ ] Create reusable buttons *(started: `Button` with variants + loading)*
- [ ] Create reusable input components *(started: `Input`)*
- [ ] Create reusable form components *(started: `FormField`, `Alert`)*
- [ ] Create cards, tables, dialogs, and dropdowns
- [ ] Implement light/dark theme support *(follows system preference; manual toggle pending)*
- [ ] Create loading skeletons
- [ ] Create empty states
- [ ] Create toast notifications
- [ ] Create reusable confirmation dialogs
- [ ] Implement accessible UI patterns
- [ ] Build a dashboard overview page

## PHASE 5 — BACKEND AND DATABASE

- [ ] Establish a consistent database schema strategy
- [ ] Organize Supabase migrations
- [ ] Create reusable server-side data access functions *(auth DAL exists)*
- [ ] Implement secure API routes or Server Actions where appropriate
- [ ] Implement request validation
- [ ] Implement consistent API error responses
- [ ] Implement role-based access control
- [ ] Define user and admin roles
- [ ] Secure database queries with Row Level Security
- [ ] Add structured server-side logging *(basic JSON logger exists)*
- [ ] Add basic error monitoring
- [ ] Implement safe file uploads
- [ ] Add background job infrastructure when needed
- [ ] Document database architecture

## PHASE 6 — ADMIN PANEL

- [ ] Create protected `/admin` routes
- [ ] Restrict access to authorized administrators
- [ ] Create admin dashboard
- [ ] Display registered users
- [ ] Add user search and filtering
- [ ] Display user account details
- [ ] Implement appropriate user management actions
- [ ] Display application statistics
- [ ] Add basic audit logging
- [ ] Verify admin permissions on the server
- [ ] Test that normal users cannot access admin data

## PHASE 7 — EMAIL AND NOTIFICATIONS

- [ ] Configure Resend
- [ ] Create reusable email sending utility
- [ ] Create email templates
- [ ] Implement welcome email
- [ ] Implement account notification emails
- [ ] Create in-app notification system
- [ ] Create notifications database table
- [ ] Display notifications in dashboard
- [ ] Mark notifications as read
- [ ] Implement notification preferences
- [ ] Add email error handling and logging

## PHASE 8 — PAYMENTS AND SUBSCRIPTIONS

- [ ] Configure Stripe
- [ ] Create pricing page
- [ ] Define reusable subscription plans
- [ ] Implement Stripe Checkout
- [ ] Implement Stripe webhook endpoint
- [ ] Verify webhook signatures
- [ ] Store customer and subscription references
- [ ] Synchronize subscription status
- [ ] Implement billing portal
- [ ] Add upgrade and downgrade flows
- [ ] Handle subscription cancellation
- [ ] Handle failed payments
- [ ] Protect paid features based on subscription status
- [ ] Add coupon support
- [ ] Test payments in Stripe test mode

## PHASE 9 — ANALYTICS AND GROWTH

- [ ] Configure PostHog
- [ ] Create reusable analytics event tracking
- [ ] Track signup events
- [ ] Track onboarding completion *(`profiles.onboarded_at` — needs live test)*
- [ ] Track important dashboard actions
- [ ] Track subscription conversion
- [ ] Implement cookie consent where legally required
- [ ] Implement feature flags
- [ ] Prepare A/B testing infrastructure
- [ ] Create email capture components
- [ ] Add referral system
- [ ] Add affiliate tracking
- [ ] Add SEO metadata defaults *(title template + description in root layout)*
- [ ] Generate sitemap and robots configuration

## PHASE 10 — BUSINESS AND LEGAL FOUNDATION

- [ ] Create landing page template *(placeholder hero exists)*
- [ ] Create reusable pricing page
- [ ] Create contact page
- [ ] Create privacy policy page structure
- [ ] Create terms of service page structure
- [ ] Add cookie policy support
- [ ] Create support/contact workflow
- [ ] Create reusable FAQ components
- [ ] Document required legal customization for each project

## PHASE 11 — TESTING, SECURITY AND DEPLOYMENT

- [ ] Configure automated testing
- [ ] Add authentication tests
- [ ] Add authorization tests
- [ ] Add database policy tests
- [ ] Add payment webhook tests
- [ ] Test mobile responsiveness
- [ ] Test accessibility
- [ ] Review security headers *(baseline headers verified; CSP pending)*
- [ ] Review rate limiting for sensitive endpoints *(relies on Supabase Auth limits for now)*
- [ ] Review environment variable security
- [ ] Configure production deployment
- [ ] Configure production environment variables
- [ ] Add CI checks
- [ ] Create deployment checklist
- [ ] Create production monitoring checklist

## PHASE 12 — REUSABLE TEMPLATE SYSTEM

- [ ] Remove hardcoded project-specific branding
- [x] Centralize application name and configuration *(`src/config/site.ts`)*
- [ ] Centralize theme settings *(tokens in `globals.css`)*
- [ ] Make optional features modular
- [ ] Document how to disable unused features
- [ ] Create reusable project initialization guide
- [ ] Create setup instructions for Supabase *(initial version in README)*
- [ ] Create setup instructions for Stripe
- [ ] Create setup instructions for Resend
- [ ] Create setup instructions for PostHog
- [ ] Document deployment steps
- [ ] Create a checklist for launching a new project
- [ ] Verify that a fresh clone can be configured successfully

---

## Known gaps / decisions log

- **2026-11-23** — Project scaffolded from scratch (`create-next-app@16.4.6`). Kept the scaffold defaults `cacheComponents`, `partialPrefetching`, `reactCompiler`. Consequence: session reads must sit inside `<Suspense>`.
- Next 16 renamed `middleware.ts` → `proxy.ts`; session refresh lives there.
- No automated tests yet (Vitest/Playwright planned for Phase 11, sooner if desired).
- No CSP yet — will be added once Stripe/PostHog script origins are known.
- Supabase built-in SMTP is rate-limited; configure Resend SMTP before production.

- **2026-11-25** — Milestone 2 started: `profiles` migration (RLS, column grants, signup trigger, backfill), profile DAL/actions, `/onboarding`, `/dashboard/settings`. Lint/typecheck/build ✅. `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in `.env.local` is truncated (Supabase answers "Invalid API key"), so nothing has been tested live yet.

- **2026-11-29** — Publishable key fixed (auth API answers 200). Profiles migration applied (anon gets `permission denied` as intended). Lint/typecheck/build ✅.

- **2026-12-01** — `SUPABASE_SECRET_KEY` added. Live tests: RLS/trigger script 20/20; full browser flow (signup → confirm → onboarding → dashboard → settings → logout → login → forgot/reset) all pass. Fixed: `Date.now()` from supabase-js `getClaims()` broke runtime prerendering of `/dashboard` and `/onboarding` → `await connection()` in the server `createClient()`. Found: `service_role` has no grants on `public.profiles` (fine for now; needed for the admin panel — add a migration in Phase 6). Known dev-only noise: "Could not validate `instant`" on `/dashboard` when the onboarding redirect fires.

## Next up

1. Click a real confirmation email once (PKCE `code` path); if it lands on `/auth/error`, add `http://localhost:3000/**` to Supabase redirect URLs.
2. Finish Phase 3: account settings, avatar upload (Supabase Storage), account deletion, RLS ownership tests.
