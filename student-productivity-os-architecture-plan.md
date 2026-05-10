# Student Productivity OS Application Architecture Plan

This document is the implementation planning blueprint for Student Productivity OS.

It is intentionally architecture-only. No implementation code is included.

## 1. Project Shape

### Product goal

Build an intermediate-level SaaS-style academic productivity app for individual students to manage:

- courses
- assignments
- deadlines
- notes
- GPA tracking
- study sessions
- weekly planning
- lightweight analytics

### Scope rule

This should feel polished and real, but not enterprise-heavy.

Keep the architecture:

- modular
- clear
- scalable enough for growth
- simple enough to finish and present in a portfolio

Avoid:

- microservices
- event buses
- overly abstract domain layers
- advanced background job infrastructure
- unnecessary real-time features

## 2. Recommended Stack

- `Next.js App Router`
- `TypeScript`
- `Tailwind CSS`
- `shadcn/ui`
- `Motion` for animation in React
- `Prisma ORM`
- `PostgreSQL`
- `Recharts`
- `Clerk` for authentication

## 3. Auth Choice: Clerk vs Supabase Auth

### Recommended choice: Clerk

Choose `Clerk` for this version.

### Why Clerk is the better fit here

The requested stack is centered on `Prisma + PostgreSQL`, not on Supabase's database API and Row Level Security model.

Clerk fits that setup more naturally because:

- it gives a fast, polished auth layer for Next.js App Router
- it works cleanly with server components, server actions, and route protection
- it avoids splitting ownership between Prisma-managed app data and Supabase-managed auth/database conventions
- it keeps auth implementation simpler for a portfolio SaaS
- it gives ready-made sign-in, sign-up, session, and user management flows with less auth boilerplate

### Why not Supabase Auth for this plan

Supabase Auth is strongest when the project is built around Supabase data access and RLS.

For a Prisma-first app, Supabase Auth introduces extra coordination:

- auth users live outside the Prisma-managed application schema
- ownership rules become more indirect
- the main advantage of Supabase Auth, tight RLS-driven data access, is less valuable when Prisma is the main data layer

### Practical architecture decision

Use Clerk for authentication and maintain an app-level `User` record in PostgreSQL that maps to the Clerk user ID.

Keep this sync simple:

- create or upsert the local user/profile record on first authenticated app visit
- avoid webhook-heavy syncing in MVP

## 4. Recommended Folder Structure

```txt
student-productivity-os/
  prisma/
    schema.prisma
    migrations/
    seed.ts
  public/
    images/
    icons/
  src/
    app/
      (public)/
        page.tsx
        features/page.tsx
      (auth)/
        sign-in/[[...sign-in]]/page.tsx
        sign-up/[[...sign-up]]/page.tsx
      (dashboard)/
        dashboard/
          layout.tsx
          page.tsx
          courses/
            page.tsx
            [courseId]/
              page.tsx
          assignments/
            page.tsx
          deadlines/
            page.tsx
          notes/
            page.tsx
          gpa/
            page.tsx
          study-sessions/
            page.tsx
          weekly-planner/
            page.tsx
          analytics/
            page.tsx
          settings/
            page.tsx
      api/
        health/route.ts
      layout.tsx
      globals.css
      not-found.tsx
    actions/
      courses.ts
      assignments.ts
      notes.ts
      grades.ts
      study-sessions.ts
      planner.ts
      settings.ts
    components/
      ui/
      layout/
      navigation/
      shared/
      feedback/
      charts/
      forms/
      dashboard/
      courses/
      assignments/
      deadlines/
      notes/
      gpa/
      study-sessions/
      weekly-planner/
      analytics/
      settings/
    features/
      auth/
      dashboard/
      courses/
      assignments/
      deadlines/
      notes/
      gpa/
      study-sessions/
      weekly-planner/
      analytics/
      settings/
    lib/
      auth/
      db/
      validations/
      queries/
      formatters/
      constants/
      utils/
      permissions/
    hooks/
    types/
      app.ts
      forms.ts
      charts.ts
    styles/
      tokens.css
  proxy.ts
  components.json
  package.json
  README.md
```

### Folder structure notes

- `app/` owns routes, layouts, loading states, and page composition.
- `features/` holds module-specific logic and keeps domain concerns grouped.
- `components/` holds reusable visual building blocks.
- `actions/` holds server mutations by feature.
- `lib/db` contains Prisma client setup and database helpers.
- `lib/validations` holds shared Zod schemas for forms and actions.
- `proxy.ts` handles request-level auth protection with Clerk.

## 5. Public Routes

Recommended public routes:

- `/`
- `/features`
- `/sign-in`
- `/sign-up`

### Public route purpose

- `/`: marketing landing page with product story and CTA
- `/features`: optional portfolio-friendly product overview page
- `/sign-in`: Clerk sign-in entry
- `/sign-up`: Clerk sign-up entry

## 6. Protected Dashboard Routes

Recommended protected routes:

- `/dashboard`
- `/dashboard/courses`
- `/dashboard/courses/[courseId]`
- `/dashboard/assignments`
- `/dashboard/deadlines`
- `/dashboard/notes`
- `/dashboard/gpa`
- `/dashboard/study-sessions`
- `/dashboard/weekly-planner`
- `/dashboard/analytics`
- `/dashboard/settings`

### Route responsibilities

#### `/dashboard`

Overview page with:

- active course count
- upcoming assignments
- overdue assignments
- GPA estimate
- study hours this week
- weekly completion summary
- quick actions

#### `/dashboard/courses`

- create, edit, archive courses
- browse current semester courses
- course summary cards

#### `/dashboard/courses/[courseId]`

- course overview
- linked assignments
- linked notes
- study session summary
- grade/GPA info for that course

#### `/dashboard/assignments`

- assignment management
- filters by course, status, priority
- sort by due date

#### `/dashboard/deadlines`

- timeline/list-first deadline visibility
- week grouping
- urgency emphasis

#### `/dashboard/notes`

- course-linked notes
- search
- tags
- pinning

#### `/dashboard/gpa`

- per-course grade record input
- semester GPA estimate
- transparent calculation display

#### `/dashboard/study-sessions`

- manual study logging
- history view
- course totals
- weekly totals

#### `/dashboard/weekly-planner`

- current week plan
- study blocks and planned tasks
- completion percentage

#### `/dashboard/analytics`

- charts and summary insights
- no predictive or AI-generated analysis

#### `/dashboard/settings`

- profile info
- default semester
- optional theme preference
- optional grading scale preference

## 7. Main Database Models

Use Prisma models backed by PostgreSQL.

### 7.1 User

Purpose:

- local application user record mapped to Clerk

Key fields:

```txt
id
clerkUserId
email
fullName
imageUrl
createdAt
updatedAt
```

### 7.2 UserPreferences

Purpose:

- store lightweight academic and UI preferences

Key fields:

```txt
id
userId
defaultSemester
themePreference
defaultGradeScale
createdAt
updatedAt
```

### 7.3 Course

Key fields:

```txt
id
userId
title
code
instructor
creditHours
semester
color
status
description
createdAt
updatedAt
```

Status values:

- `active`
- `completed`
- `archived`

### 7.4 Assignment

Key fields:

```txt
id
userId
courseId
title
description
dueAt
priority
status
estimatedMinutes
actualMinutes
link
createdAt
updatedAt
```

Status values:

- `not_started`
- `in_progress`
- `submitted`

Important note:

Do not store `overdue` as a permanent database status. Compute it from `dueAt` plus completion state.

### 7.5 Note

Key fields:

```txt
id
userId
courseId
title
content
tags
isPinned
createdAt
updatedAt
```

### 7.6 GradeRecord

Key fields:

```txt
id
userId
courseId
gradeLabel
gradePoint
creditHours
createdAt
updatedAt
```

### 7.7 StudySession

Key fields:

```txt
id
userId
courseId
title
sessionDate
startTime
endTime
durationMinutes
focusRating
reflection
createdAt
updatedAt
```

### 7.8 PlannerItem

Key fields:

```txt
id
userId
courseId
assignmentId
title
plannedFor
startTime
endTime
priority
status
createdAt
updatedAt
```

Status values:

- `planned`
- `completed`
- `skipped`

### Model relationships

- one `User` has one `UserPreferences`
- one `User` has many `Course`
- one `User` has many `Assignment`
- one `User` has many `Note`
- one `User` has many `GradeRecord`
- one `User` has many `StudySession`
- one `User` has many `PlannerItem`
- one `Course` has many `Assignment`
- one `Course` has many `Note`
- one `Course` has many `GradeRecord`
- one `Course` has many `StudySession`
- one `PlannerItem` can optionally reference one `Assignment`

## 8. Feature Modules

Organize the app by product module, not by technical layer alone.

### 8.1 Auth module

Responsibilities:

- Clerk route protection
- session access
- current user lookup
- local user bootstrap

### 8.2 Dashboard module

Responsibilities:

- summary queries
- dashboard cards
- quick actions
- recent and upcoming activity

### 8.3 Courses module

Responsibilities:

- CRUD
- course details
- course-linked aggregates

### 8.4 Assignments module

Responsibilities:

- CRUD
- filtering and sorting
- urgency calculations

### 8.5 Deadlines module

Responsibilities:

- upcoming workload view
- weekly deadline grouping
- due-soon prioritization

### 8.6 Notes module

Responsibilities:

- CRUD
- search
- pinning
- course tagging

### 8.7 GPA module

Responsibilities:

- grade entry
- GPA math
- display of grading assumptions

### 8.8 Study Sessions module

Responsibilities:

- logging study sessions
- time summaries
- focus trends

### 8.9 Weekly Planner module

Responsibilities:

- CRUD
- weekly organization
- completion tracking

### 8.10 Analytics module

Responsibilities:

- study charts
- assignment completion charts
- workload summaries

### 8.11 Settings module

Responsibilities:

- profile preferences
- semester defaults
- grade scale defaults

## 9. Component Structure

Keep components at three levels.

### 9.1 UI primitives

Located in `components/ui`

Examples:

- button
- input
- textarea
- select
- dialog
- sheet
- dropdown-menu
- table
- tabs
- card
- badge
- skeleton
- toast

These come mostly from `shadcn/ui`.

### 9.2 Shared app components

Located in `components/shared`, `components/layout`, `components/navigation`, and `components/feedback`

Examples:

- `AppShell`
- `SidebarNav`
- `MobileNav`
- `TopHeader`
- `UserMenu`
- `PageHeader`
- `SectionCard`
- `StatCard`
- `EmptyState`
- `ConfirmDialog`
- `SearchInput`
- `FilterBar`
- `LoadingBlock`
- `ErrorState`

### 9.3 Feature components

Located in module-specific folders.

Examples:

- `CourseCard`
- `CourseForm`
- `CourseOverviewPanel`
- `AssignmentForm`
- `AssignmentTable`
- `DeadlineList`
- `DeadlineWeekGroup`
- `NoteEditor`
- `NoteCard`
- `GpaSummaryCard`
- `GradeEntryTable`
- `StudySessionForm`
- `StudySessionHistory`
- `WeeklyPlannerBoard`
- `PlannerItemCard`
- `AnalyticsChartCard`

### Animation component usage

Use Motion selectively for:

- page section reveals
- list item enter/exit transitions
- modal and sheet transitions
- dashboard card emphasis
- planner interactions

Do not animate everything. Keep motion purposeful and calm.

## 10. Server/Client Component Strategy

Use App Router the way it is strongest: server-first by default.

### Server Components should handle

- page-level data fetching
- auth-aware route guards
- dashboard summary queries
- list pages with initial data
- course detail page composition
- analytics data preparation

### Client Components should handle

- forms
- interactive filters
- search inputs
- tabs
- dialogs
- dropdown interactions
- chart wrappers if needed
- Motion-driven transitions

### Practical rule

Default to Server Components unless the component needs:

- browser events
- local state
- effects
- form libraries
- animations tied to interaction

### Server actions strategy

Use server actions for:

- create/update/delete operations
- authenticated mutations
- post-submit revalidation

Keep each action:

- feature-scoped
- authenticated
- validated with Zod
- small and explicit

Avoid building a large service layer for MVP.

## 11. Form Validation Strategy

Use `Zod` as the source of truth for validation.

Use `React Hook Form` for interactive form state.

### Validation approach

- client-side validation for immediate UX feedback
- server-side validation again inside server actions
- shared Zod schemas to avoid drift

### Schema placement

Store feature schemas in:

- `src/lib/validations/course.ts`
- `src/lib/validations/assignment.ts`
- `src/lib/validations/note.ts`
- `src/lib/validations/gpa.ts`
- `src/lib/validations/study-session.ts`
- `src/lib/validations/planner.ts`

### Validation responsibilities

- required fields
- enum/status safety
- date sanity
- number ranges
- URL shape where applicable
- GPA input bounds

### UX expectations

- inline field errors
- clear submit errors
- disabled submit during pending states
- success feedback after save

## 12. Loading, Error, and Empty State Strategy

This app will feel professional only if non-happy states are designed intentionally.

### Loading states

Use route and component loading states for:

- dashboard page load
- table/list fetches
- course detail loading
- charts
- form submission

Patterns:

- skeleton cards
- skeleton table rows
- pending button states
- delayed chart placeholders

### Error states

Have three levels of error handling:

#### Page-level errors

- route `error.tsx` boundaries where useful
- full-page fallback with retry action

#### Section-level errors

- dashboard widget fallback cards
- chart fallback panels

#### Form-level errors

- field errors
- top-level action error message

### Empty states

Design empty states for:

- no courses
- no assignments
- no notes
- no planner items
- no study sessions
- no analytics data yet

Each empty state should:

- explain what the feature is for
- suggest the next action
- include a clear CTA

## 13. Testing Strategy

Keep testing practical and portfolio-appropriate.

### Recommended test stack

- `Vitest` for unit tests
- `React Testing Library` for component tests
- `Playwright` for end-to-end tests

### What to test first

#### Unit tests

- GPA calculation helpers
- assignment status/overdue utilities
- weekly planner grouping helpers
- analytics aggregation helpers
- validation schemas

#### Component tests

- forms rendering validation errors
- filter bars
- status badges
- empty states
- planner item card interactions

#### E2E tests

- sign up / sign in / sign out
- create course
- create assignment
- create note
- add grade record and view GPA
- log study session
- create weekly planner item
- dashboard reflects data changes

### Testing priority rule

Because App Router async server components are better verified through real flows than deep isolated tests, prioritize:

1. utility tests
2. form/component tests
3. a small set of high-value E2E flows

Do not aim for exhaustive coverage in MVP.

## 14. Deployment Plan

### Recommended hosting

- `Vercel` for the Next.js app
- managed `PostgreSQL` for the database
- `Clerk` for auth hosting

### Why this plan works

- Vercel is the smoothest fit for Next.js App Router
- PostgreSQL hosting stays independent and portable
- Clerk remains isolated as the auth provider

### Deployment flow

#### App

- connect GitHub repository to Vercel
- configure production environment variables
- deploy preview branches automatically

#### Database

- provision managed PostgreSQL
- set `DATABASE_URL`
- run Prisma migrations in deployment workflow
- seed optional demo data only in non-production or controlled demo setups

#### Auth

- configure Clerk application
- set Clerk publishable and secret keys
- configure allowed redirect URLs for local and production environments

### Environment variables

Plan for:

- `DATABASE_URL`
- `DIRECT_URL` if needed by Prisma workflows
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
- `CLERK_SECRET_KEY`
- app URL variables for production callbacks

### Pre-launch checklist

- environment variables verified
- production database migrated
- protected routes tested
- mobile layout checked
- charts render with real data
- empty states verified
- README updated
- screenshots captured

## 15. Suggested Build Sequence

### Phase 1

- initialize project
- configure Tailwind, shadcn, Motion, Prisma, Clerk
- establish global layout and visual tokens

### Phase 2

- auth flow
- protected shell
- sidebar and top navigation

### Phase 3

- Prisma schema
- migrations
- local user bootstrap

### Phase 4

- courses
- assignments
- notes

### Phase 5

- GPA
- study sessions
- weekly planner

### Phase 6

- dashboard
- deadlines
- analytics

### Phase 7

- polish
- tests
- seed data
- deployment

## 16. Final Architecture Summary

The right architecture for this project is:

- a server-first Next.js App Router application
- Clerk for authentication
- Prisma + PostgreSQL for application data
- feature-based organization
- reusable UI and form patterns
- simple, trustworthy analytics derived from real records
- enough testing and deployment discipline to feel professional without becoming enterprise-heavy

That keeps Student Productivity OS aligned with its goal: a clean, serious, portfolio-grade SaaS for students.
