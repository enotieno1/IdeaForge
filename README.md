# IdeaForge — Phase 1: Project Setup & Authentication

**Turn Ideas Into Reality.** An AI-powered innovation platform (in progress).

This is **Phase 1 of 10** from the full build plan. It delivers a working
Next.js 14 App Router project with complete authentication — everything
later phases (AI idea generator, business builder, journal, mentor chat,
teams, billing, admin) will be layered on top of.

## What's included in Phase 1

- Next.js 14 (App Router) + TypeScript + Tailwind CSS, IdeaForge branding (blue/purple gradient, dark mode)
- Prisma schema with `User`, `Account`, `Session`, `VerificationToken` models
- NextAuth (Auth.js) with:
  - Email/password (Credentials provider, bcrypt-hashed passwords)
  - Google OAuth
  - GitHub OAuth
  - Email verification flow (required before password login)
  - Forgot / reset password flow
  - JWT sessions carrying `role` and `plan`
- Protected `/dashboard` route via middleware
- Landing page + full auth UI (login, signup, forgot password, reset password, verify email)
- Basic rate limiting on registration
- Seed script with a demo admin + demo user

## 1. Install dependencies

```bash
npm install
```

## 2. Set up environment variables

```bash
cp .env.example .env
```

Fill in:

| Variable | Where to get it |
|---|---|
| `DATABASE_URL` | A Postgres connection string — [Supabase](https://supabase.com), [Neon](https://neon.tech), or [Railway](https://railway.app) all have free tiers |
| `NEXTAUTH_SECRET` | Run `openssl rand -base64 32` |
| `NEXTAUTH_URL` | `http://localhost:3000` for local dev |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | [Google Cloud Console](https://console.cloud.google.com/apis/credentials) → OAuth client → redirect URI `http://localhost:3000/api/auth/callback/google` |
| `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET` | [GitHub Developer Settings](https://github.com/settings/developers) → OAuth App → callback URL `http://localhost:3000/api/auth/callback/github` |
| `RESEND_API_KEY` | [Resend](https://resend.com) — optional in dev; verification/reset emails just log to the console if left blank |

OpenAI and Stripe keys are listed in `.env.example` but not needed until
Phase 3 and Phase 8 respectively.

## 3. Set up the database

```bash
npm run db:push     # push schema to your Postgres DB (fast, good for dev)
# or
npm run db:migrate  # create a tracked migration (recommended before production)

npm run db:seed      # creates admin@ideaforge.app and demo@ideaforge.app (password: Demo@2026)
```

## 4. Run it

```bash
npm run dev
```

Visit `http://localhost:3000`. Sign up with email, or use the seeded demo
account (`demo@ideaforge.app` / `Demo@2026`) to skip straight to the
dashboard.

## Folder structure

```
ideaforge/
├── app/
│   ├── (auth)/                  # Auth pages, share a branded split layout
│   │   ├── login/
│   │   ├── signup/
│   │   ├── forgot-password/
│   │   ├── reset-password/
│   │   ├── verify-email/
│   │   └── layout.tsx
│   ├── api/
│   │   └── auth/
│   │       ├── [...nextauth]/   # NextAuth handler
│   │       ├── register/
│   │       ├── verify/
│   │       ├── forgot-password/
│   │       └── reset-password/
│   ├── dashboard/                # Protected route (middleware-guarded)
│   ├── layout.tsx
│   ├── page.tsx                  # Landing page
│   └── globals.css
├── components/
│   ├── auth/                     # LoginForm, SignUpForm, OAuthButtons
│   ├── dashboard/
│   └── providers.tsx              # SessionProvider + Toaster
├── lib/
│   ├── auth.ts                   # NextAuth config
│   ├── prisma.ts                 # Prisma client singleton
│   ├── email.ts                  # Resend wrapper (console fallback in dev)
│   ├── utils.ts
│   └── validations/auth.ts       # Zod schemas
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── middleware.ts                 # Protects /dashboard, /admin
└── types/next-auth.d.ts          # Session/JWT type augmentation
```

## Deploying (Vercel)

1. Push this repo to GitHub.
2. Import it in [Vercel](https://vercel.com/new).
3. Add all variables from `.env.example` in Project Settings → Environment Variables (use production values — a hosted Postgres DB, production OAuth redirect URIs, a real `NEXTAUTH_URL`).
4. Update your Google/GitHub OAuth app callback URLs to your production domain, e.g. `https://yourapp.vercel.app/api/auth/callback/google`.
5. Deploy. Vercel will run `next build`, and `postinstall` will run `prisma generate` automatically.
6. Run `npx prisma migrate deploy` against your production database (via Vercel's CLI or a one-off job) before first use.

## Security notes already in place

- Passwords hashed with bcrypt (cost factor 12), never stored in plaintext
- Login requires verified email
- Password reset/verification tokens are single-use, random 32-byte hex, and expire (24h / 1h)
- Forgot-password endpoint never reveals whether an email is registered
- Basic in-memory rate limiting on `/api/auth/register` (swap for Redis/Upstash before scaling past one server instance)
- Zod validation on every API input
- Middleware-gated `/dashboard` and `/admin` routes

## What's next

- **Phase 2**: Real dashboard (greeting, daily challenge, recent/saved ideas, AI recommendations, stats) + expanded Prisma models
- **Phase 3**: AI Idea Generator (OpenAI integration)
- **Phase 4**: Business Builder + Idea Journal
- ...through Phase 10 (testing, optimization, deployment)

Say the word and I'll move on to Phase 2.
