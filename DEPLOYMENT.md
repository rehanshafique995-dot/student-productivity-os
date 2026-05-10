# Deployment Guide

This guide covers the current deployment posture for Student Productivity OS. It does not introduce new features; it documents the production checks, required environment variables, database behavior, and Vercel caveats.

## Current Status

- The app builds successfully with `npm run build`.
- Node.js `24.x` is required because the app uses Node's built-in `node:sqlite` module.
- Clerk is required for authentication in local, preview, and production environments.
- The current database is file-backed SQLite. This is suitable for local development and small demos with persistent disk, but it is not durable on Vercel serverless functions.

## Required Environment Variables

| Variable | Required | Local Example | Production Notes |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Yes | `pk_test_...` | Use the Clerk production publishable key for the deployed domain. |
| `CLERK_SECRET_KEY` | Yes | `sk_test_...` | Use the Clerk production secret key. Do not expose it to client code. |
| `DATABASE_PATH` | Yes | `.data/student-productivity-os.sqlite` | On Vercel demo deployments, use `/tmp/student-productivity-os.sqlite`; for durable production, move to hosted database storage. |

## Clerk Authentication Setup

Before testing login, configure the Clerk application under **User & authentication**:

- Enable **Email address** as a sign-up/sign-in identifier.
- Enable **Password** for email/password login.
- Enable the **Google** social connection.
- Disable **Phone number** as a required identifier or available sign-in method if SMS is not reliable for your region.
- Confirm the local development origin `http://localhost:3000` is allowed for the development instance.
- For production, add the deployed Vercel domain and any preview domains in Clerk.

The app renders Clerk's `<SignIn />` and `<SignUp />` components at `/login` and `/signup`. Those components display the auth methods enabled in the Clerk Dashboard.

## Local Verification

Run these commands before deploying:

```bash
npm install
npm run typecheck
npm run test
npm run build
```

Then create `.env.local` from `.env.example`, add real Clerk keys, and start the local server:

```bash
npm run dev
```

Open `http://localhost:3000`, sign up or log in, and smoke-test the dashboard modules.

## Database Migrations

Runtime schema setup lives in `src/lib/db/sqlite.ts`.

SQL migration snapshots live in `database/migrations`:

- `20260425000000_courses_module_sqlite.sql`
- `20260425010000_assignments_module_sqlite.sql`
- `20260425020000_deadlines_module_sqlite.sql`
- `20260425030000_notes_module_sqlite.sql`
- `20260425040000_gpa_module_sqlite.sql`
- `20260425050000_study_sessions_module_sqlite.sql`
- `20260425060000_weekly_plan_module_sqlite.sql`
- `20260425070000_settings_profile_fields_sqlite.sql`

For local SQLite usage, the app creates the database file and required tables automatically when authenticated dashboard routes access the database.

## Vercel Deployment Steps

1. Push the repository to GitHub.
2. Create a new Vercel project and import the repository.
3. Keep the framework preset as Next.js.
4. Use the default install command:

```bash
npm install
```

5. Use the default build command:

```bash
npm run build
```

6. Confirm Vercel uses Node.js `24.x`. The repository includes this in `package.json`:

```json
{
  "engines": {
    "node": "24.x"
  }
}
```

7. Add production environment variables in Vercel Project Settings:

```bash
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_live_...
CLERK_SECRET_KEY=sk_live_...
DATABASE_PATH=/tmp/student-productivity-os.sqlite
```

8. In Clerk, configure the Vercel production domain and preview domains as allowed application domains.
9. Deploy.
10. Smoke-test `/`, `/login`, `/signup`, `/dashboard`, and every dashboard module.

## Vercel SQLite Warning

Vercel functions do not provide durable application filesystem storage. `/tmp` is writable scratch space, but it can reset between deployments, cold starts, or function instances.

That means `DATABASE_PATH=/tmp/student-productivity-os.sqlite` is acceptable only for a temporary demo where data loss is expected. Before inviting real users, replace the file-backed SQLite layer with a durable hosted database and port the migration logic.

## Demo User Guidance

Do not commit demo credentials.

For portfolio demos, create a throwaway user through `/signup` in a dedicated Clerk test or demo environment. If credentials are shared publicly, avoid real personal data and delete or rotate the account after the demo.

## Post-Deploy Smoke Test

- Public landing page loads at `/`.
- `/login` and `/signup` load without an existing session.
- Unauthenticated `/dashboard` redirects to `/login`.
- Authenticated `/login` and `/signup` redirect to `/dashboard`.
- Dashboard overview loads real user data or empty states.
- Courses create/edit/delete/detail flows work.
- Assignments create/edit/delete/complete/filter flows work.
- Deadlines manual creation and assignment due-date display work.
- Notes create/edit/delete/pin/search/filter flows work.
- GPA semester creation and trend chart work.
- Study sessions creation and charts work.
- Weekly planner creation and complete action work.
- Settings profile update persists.
