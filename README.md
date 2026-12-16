# Ennearock Starter

A reusable, production-oriented foundation for SaaS apps, dashboards, and customer portals.

**Stack:** Next.js 16 (App Router, Cache Components) · TypeScript (strict) · Tailwind CSS v4 · Supabase (Auth, Postgres, Storage) · Stripe · Resend · PostHog

> Roadmap and progress: see [`TODO.md`](./TODO.md).

## Quick start

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

| Script              | What it does                                  |
| ------------------- | --------------------------------------------- |
| `npm run dev`       | Start the dev server                          |
| `npm run build`     | Production build                              |
| `npm run lint`      | ESLint                                        |
| `npm run typecheck` | Generate route types + `tsc --noEmit`         |
| `npm run check`     | Lint + typecheck (run before every commit)    |

## Supabase setup

1. Create a project at [supabase.com](https://supabase.com).
2. **Project Settings → API Keys**: copy the Project URL and the **publishable** key into `.env.local`
   (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`). Never put the secret key in a `NEXT_PUBLIC_` variable.
3. **Authentication → URL Configuration**
   - Site URL: `http://localhost:3000` (your production URL in prod)
   - Redirect URLs: add `http://localhost:3000/auth/confirm` (and the production equivalent)
4. **Authentication → Sign In / Providers → Email**: keep *Confirm email* enabled.
5. **Authentication → Email Templates** (recommended — links then work across browsers/devices):
   - *Confirm signup* link:
     `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email&next=/dashboard`
   - *Reset password* link:
     `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=recovery`

   The default templates also work, but only when the link is opened in the same browser that started the flow (PKCE).
6. **Database:** apply the migrations in `supabase/migrations/` in filename order — either paste each file into
   **SQL Editor** and run it, or with the Supabase CLI: `npx supabase link --project-ref <ref>` then `npx supabase db push`.
6. Supabase's built-in email service is heavily rate-limited and meant for testing only. Configure custom SMTP (e.g. Resend) before production.

## Architecture

```
src/
  app/
    (auth)/            login, signup, forgot-password, reset-password
    auth/confirm/      Route Handler for email links (token_hash + PKCE code)
    auth/error/        Invalid/expired link page
    dashboard/         Protected area
    error.tsx, global-error.tsx, loading.tsx, not-found.tsx
  components/
    ui/                Reusable primitives (Button, Input, FormField, Alert)
    auth/              Auth forms (Client Components using useActionState)
    dashboard/         Dashboard chrome
  config/site.ts       App name, routes, protected-route lists — edit per project
  lib/
    env.ts             Validated public env vars (zod)
    supabase/          client.ts (browser) · server.ts (RSC/actions) · proxy.ts (session refresh)
    auth/              actions.ts (Server Actions) · dal.ts (getCurrentUser/requireUser) · redirect.ts · errors.ts
    validation/        zod schemas
    action-state.ts    Shared form-action result type
    logger.ts          Structured server logger
  proxy.ts             Next 16 "proxy" (formerly middleware): refreshes the session + route guards
```

### Auth security model

- **Session refresh** happens in `src/proxy.ts` on every request via `supabase.auth.getClaims()` (verifies the JWT signature).
- **Route guards are layered:** the proxy redirects early, and every protected page/action re-verifies with `requireUser()` from the Data Access Layer. Never rely on the proxy alone.
- **Server-side user identity** always comes from `getClaims()`, never from `getSession()`.
- **Open-redirect protection:** `?next=` values pass through `safeRedirectPath()`.
- **No account enumeration:** signup and forgot-password return the same message whether or not the email exists.
- **Cache Components:** anything that reads cookies or the session must be inside a `<Suspense>` boundary (enforced at build time).
- Baseline security headers are set in `next.config.ts`; a CSP comes in Phase 11.
