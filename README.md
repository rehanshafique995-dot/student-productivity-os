# Student Productivity OS

Student Productivity OS is a portfolio-grade SaaS dashboard for students who want one focused place to manage coursework, deadlines, notes, GPA tracking, study time, weekly planning, and progress analytics.

The app includes authentication, protected dashboard routes, per-user data ownership, polished loading/error/empty states, and a responsive public landing page that reflects the implemented product.

## Features

- Authentication with sign up, login, logout, protected dashboard routes, and user profile sync.
- Courses with create, read, update, delete, detail pages, validation, and per-user access control.
- Assignments with course linking, due dates, priority/status badges, filters, overdue states, and completion actions.
- Deadlines with assignment due dates plus manual quiz, exam, project, personal, and assignment deadlines.
- Notes with editor pages, course linking, pinning, tags, search, and filtering.
- GPA tracking with semester records, course entries, semester GPA, cumulative GPA, and GPA trend charts.
- Study sessions with manual logging, course links, weekly summaries, and study charts.
- Weekly planner with Monday-Sunday layout, course/assignment links, and completion tracking.
- Dashboard analytics with real summary cards, today's plan, upcoming work, and charts.
- Settings for profile and academic information.

## Tech Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Clerk for authentication
- Node.js built-in SQLite via `node:sqlite`
- Recharts for analytics charts
- Motion for landing page animation
- Radix Alert Dialog for confirmations
- `next-themes` for theme preference support

## Screenshots

Screenshots are intentionally left as placeholders so the deployed app can be captured with real data.

- Landing page: `public/screenshots/landing.png`
- Dashboard analytics: `public/screenshots/dashboard.png`
- Courses module: `public/screenshots/courses.png`
- Assignments module: `public/screenshots/assignments.png`
- Notes editor: `public/screenshots/notes.png`

## Getting Started

Use Node.js 24.x. The project pins this in `package.json` because the database layer uses Node's built-in `node:sqlite` module.

```bash
npm install
```

Create a local environment file:

```bash
cp .env.example .env.local
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Fill in the Clerk keys in `.env.local`, then start the app:

```bash
npm run dev
```

Open `http://localhost:3000`, sign up, and continue to `/dashboard`.

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Yes | Clerk publishable key used by the browser. Use a `pk_test_` key locally and a `pk_live_` key in production. |
| `CLERK_SECRET_KEY` | Yes | Clerk secret key used by server-side auth. Never expose this in client code. |
| `DATABASE_PATH` | Yes | SQLite database file path. Local default: `.data/student-productivity-os.sqlite`. |

The example file is available at `.env.example`.

## Clerk Authentication Setup

Configure authentication methods in the Clerk Dashboard under **User & authentication**:

- Enable **Email address** as an identifier.
- Enable **Password** for email/password sign-in.
- Enable the **Google** social connection for Gmail/Google OAuth.
- Disable **Phone number** as a required identifier or sign-in method if SMS delivery is unreliable for your test region.
- Keep `/login` as the sign-in URL and `/signup` as the sign-up URL for this app.

The app uses Clerk's hosted `<SignIn />` and `<SignUp />` components, so the available methods shown in the UI come from the Clerk Dashboard configuration.

## Database Setup

This project currently uses a file-backed SQLite database through `node:sqlite`.

For local development, set:

```bash
DATABASE_PATH=.data/student-productivity-os.sqlite
```

The database file and tables are created automatically the first time an authenticated user reaches a server-rendered dashboard route. Runtime schema setup lives in `src/lib/db/sqlite.ts`.

SQL migration snapshots are stored in `database/migrations`:

- `20260425000000_courses_module_sqlite.sql`
- `20260425010000_assignments_module_sqlite.sql`
- `20260425020000_deadlines_module_sqlite.sql`
- `20260425030000_notes_module_sqlite.sql`
- `20260425040000_gpa_module_sqlite.sql`
- `20260425050000_study_sessions_module_sqlite.sql`
- `20260425060000_weekly_plan_module_sqlite.sql`
- `20260425070000_settings_profile_fields_sqlite.sql`

When changing schema, update both the runtime migration logic and the matching SQL migration snapshot so local development and deployment notes stay aligned.

## Quality Checks

```bash
npm run typecheck
npm run test
npm run build
```

There is no lint script configured yet. Next.js 16 no longer exposes the old `next lint` command, so add an ESLint setup separately before relying on lint checks in CI.

## Deployment Guide

For the focused deployment checklist, see `DEPLOYMENT.md`.
For the GitHub publishing checklist, see `GITHUB.md`.

### Vercel

1. Import the repository into Vercel.
2. Keep the default framework preset as Next.js.
3. Use the default build command:

```bash
npm run build
```

4. Confirm the Node.js version is `24.x`. The repository already includes:

```json
{
  "engines": {
    "node": "24.x"
  }
}
```

5. Add environment variables in Vercel Project Settings:

```bash
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_live_...
CLERK_SECRET_KEY=sk_live_...
DATABASE_PATH=/tmp/student-productivity-os.sqlite
```

6. In Clerk, add the deployed Vercel domain to the allowed production domains for the Clerk application.
7. Deploy and smoke-test sign up, login, `/dashboard`, and each dashboard module.

Important: Vercel Functions have a read-only filesystem with writable `/tmp` scratch space. Setting `DATABASE_PATH=/tmp/student-productivity-os.sqlite` avoids filesystem write errors for a demo deployment, but it is not durable storage. Data can reset between function instances, cold starts, or deployments.

For a real production deployment with persistent user data, replace the file-backed SQLite layer with a durable hosted database and port the migrations before inviting real users.

### Persistent Deployments Outside Vercel

For a small self-hosted demo, deploy to an environment with Node.js 24.x and persistent disk, then set `DATABASE_PATH` to a writable persistent volume path. Keep regular backups if real user data is stored.

## Demo User Guidance

No demo credentials are committed or seeded, which is the safest default.

For demos, create a test account through `/signup` in a local, preview, or dedicated demo Clerk instance. If you share credentials publicly, use a throwaway Clerk user, avoid real personal data, and rotate or delete the account after the demo.

## Production Notes

- The production build passes locally with Node.js 24.x.
- `node:sqlite` may print Node experimental warnings during build or runtime.
- Auth requires valid Clerk production keys and configured Clerk domains.
- File-backed SQLite is not durable on Vercel; use a hosted database for production data persistence.

## Reference Docs

- [Vercel supported Node.js versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions)
- [Vercel Functions runtime filesystem support](https://vercel.com/docs/functions/runtimes)
- [Clerk environment variables](https://clerk.com/docs/guides/development/clerk-environment-variables)
