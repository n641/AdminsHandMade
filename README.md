# HandMade — Admins App

Login-only admin console for HandMade (Plan 2). Role-routed into a **Provider**
and a **Super Admin** experience. There is **no signup** — only login, forgot
password, and reset password. Built with Vite + React 19, React Router v7,
TanStack Query, React Hook Form + Zod, Tailwind v4, react-i18next (EN/AR + RTL)
and Supabase.

## Getting started

```bash
npm install
cp .env.example .env   # then fill in your Supabase project values
npm run dev
```

| Script          | Description                          |
| --------------- | ------------------------------------ |
| `npm run dev`   | Start the dev server                 |
| `npm run build` | Type-check (`tsc -b`) + bundle       |
| `npm run lint`  | ESLint                               |

## Supabase requirements

The auth flows assume the Plan 1 backend and two things in particular:

1. **Role source — `profiles.role`.** Login reads the signed-in user's role from
   an RLS-protected `profiles` row (`role` ∈ `superadmin` | `provider` | `user`).
   `superadmin` → `/admin`, `provider` → `/provider`, `user` (buyers) are signed
   out and rejected. The lookup lives in exactly one place,
   `getUserRole()` in `src/features/auth/api/authApi.ts` — change it there if the
   backend moves the role (e.g. to an `app_metadata` JWT claim or a `user_roles`
   table). Never authorize on `user_metadata` (it is client-writable).
2. **Reset-password redirect URL.** Add `<origin>/reset-password` (e.g.
   `http://localhost:5173/reset-password` and the production origin) under
   Supabase → Auth → URL Configuration → Redirect URLs, or the recovery link
   silently fails. Recovery uses the PKCE flow, so the link must be opened in the
   same browser that requested it.

## Structure

```
src/
  app/                 # providers tree + router
  config/i18n.ts       # i18next (en/ar) + <html dir lang> sync
  lib/                 # env, supabase client, cn()
  styles/tokens.css    # design tokens (Tailwind v4 @theme) from Figma HandMade-v2
  locales/{en,ar}/     # translations (common, auth)
  components/ui/        # shared primitives (Button, InputField, PasswordInput, …)
  features/
    auth/
      api/             # authApi — the only boundary to Supabase auth
      context/         # AuthProvider, useAuth (session + role + loading)
      guards/          # RequireAuth, RequireRole, RedirectIfAuthenticated
      hooks/           # useLogin, useForgotPassword, useResetPassword
      pages/           # LoginPage, ForgotPasswordPage, ResetPasswordPage
      schemas.ts       # Zod schemas (messages are i18n keys)
    dashboard/         # temporary role landings (replaced in Plans 2–3)
```

`lib/`, `config/`, `styles/`, `components/ui/` and `locales/` are the shared
foundation the plan earmarks for `packages/shared`; keep them free of
`features/*` imports so they can be extracted later without a rewrite.
