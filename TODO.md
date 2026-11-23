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
- [ ] Implement email/password signup *(implemented — needs live test)*
- [ ] Implement login *(implemented — needs live test)*
- [ ] Implement logout *(implemented — needs live test)*
- [ ] Implement email confirmation callback *(`/auth/confirm`, token_hash + PKCE; invalid links verified → `/auth/error`; needs live test)*
- [ ] Implement forgot-password flow *(implemented — needs live test)*
- [ ] Implement reset-password flow *(implemented — needs live test)*
- [x] Protect dashboard routes *(proxy + `requireUser()` in DAL)*
- [x] Redirect unauthenticated users to login *(preserves `?next=`)*
- [ ] Redirect authenticated users appropriately *(proxy sends signed-in users from login/signup to dashboard — needs live test)*
- [x] Display authentication errors clearly *(mapped messages, field-level errors)*
- [x] Add authentication loading states
- [x] Validate authentication forms *(zod, server-side)*
- [ ] Test authentication flows end to end *(manual test pending; automated tests in Phase 11)*

## PHASE 3 — USER PROFILES AND ONBOARDING

- [ ] Create a `profiles` table linked to Supabase Auth users
- [ ] Create database migrations
- [ ] Configure Row Level Security policies
- [ ] Automatically create profiles for new users
- [ ] Create onboarding page
- [ ] Collect basic user information
- [ ] Implement profile editing
- [ ] Implement account settings
- [ ] Implement avatar upload using Supabase Storage
- [ ] Track onboarding completion
- [ ] Add account deletion functionality
- [ ] Test profile ownership and access restrictions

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
- [ ] Track onboarding completion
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

## Next up

1. Live-test Milestone 1 against a real Supabase project and tick the Phase 2 items.
2. **Milestone 2:** `profiles` table + migration + RLS + auto-create trigger (Phase 3), then onboarding.
