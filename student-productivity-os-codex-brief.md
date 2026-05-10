# Student Productivity Operating System — Product Brief for Codex

## 1. Purpose of This File

This markdown file is a **project-intent brief**, not an implementation request yet.

The goal is to explain the product I want to build so Codex understands the vision, scope, architecture direction, feature boundaries, and quality expectations before any code generation starts.

Codex should **not generate code immediately** from this file unless explicitly instructed later. This document is the master context for planning, architecture discussion, task breakdown, and future implementation.

---

## 2. Product Name

**Student Productivity OS**

Optional future branding names:

- StudyOS
- CampusFlow
- SemesterOS
- ScholarStack
- FocusDesk

For now, use the internal project name:

```txt
student-productivity-os
```

---

## 3. One-Line Vision

Build an intermediate-level, polished SaaS-style web application that helps students manage their academic life in one place: courses, assignments, deadlines, notes, GPA, study sessions, and weekly planning.

---

## 4. Product Positioning

This is not a basic to-do app.

This should feel like a small but serious SaaS product built for students who want academic clarity, productivity, and semester control.

The product should combine:

- a clean academic dashboard
- course management
- assignment tracking
- deadline visibility
- note organization
- GPA planning
- study-session tracking
- weekly planning
- progress analytics

The application should be **medium/intermediate scope**, not over-engineered, but polished enough to showcase as a professional portfolio project.

---

## 5. Target User

Primary user:

```txt
University / college student managing multiple courses, assignments, deadlines, study goals, and academic progress.
```

User characteristics:

- has multiple courses in a semester
- forgets deadlines or struggles with workload visibility
- wants one dashboard for academic planning
- wants to track GPA and study progress
- wants simple notes tied to courses
- wants weekly planning without using too many disconnected apps

---

## 6. Problem Statement

Students often use separate tools for academic productivity:

- Google Calendar for deadlines
- Notion for notes
- spreadsheets for GPA
- paper or phone notes for assignments
- random reminders for study sessions
- separate task managers for planning

This creates fragmentation.

The problem:

```txt
Students lack one focused, academic-first productivity system that connects courses, deadlines, assignments, notes, GPA, and weekly study planning.
```

---

## 7. Product Goal

Create a student-centered productivity web app where the user can:

1. Add and manage semester courses.
2. Track assignments and deadlines.
3. Organize notes by course.
4. Plan study sessions.
5. View weekly academic workload.
6. Calculate and estimate GPA.
7. See progress analytics from a dashboard.

The final result should feel like a real SaaS application with authentication, persistent data, responsive UI, dashboard cards, empty states, forms, validation, and clean navigation.

---

## 8. Core Product Principles

### 8.1 Academic-first

Every feature should map to a real student workflow.

Do not build generic productivity features unless they directly support academic planning.

### 8.2 Medium scope

This is not a huge enterprise platform.

Keep the scope realistic for a portfolio-level SaaS:

- strong MVP
- clean UI
- complete core flows
- limited but meaningful analytics
- no unnecessary complexity

### 8.3 Polished UX

The product should feel modern, calm, and focused.

Important UX expectations:

- clean dashboard
- simple sidebar navigation
- responsive layout
- good empty states
- clear form validation
- status badges
- progress indicators
- charts where useful
- keyboard-friendly forms where possible

### 8.4 Real SaaS structure

Even if this is a portfolio project, structure it like a real product:

- authentication
- protected dashboard routes
- database models
- user-owned records
- server-side validation
- reusable components
- maintainable folder structure
- deployment-ready configuration

### 8.5 No fake complexity

Avoid adding features only to look advanced.

Do not include AI, LangChain, VectorDB, agents, or RAG in this project. Those are outside the scope because I am already learning them separately in my AI engineering roadmap.

This project should primarily showcase web-app engineering, SaaS design, product thinking, frontend/backend skill, and database modeling.

---

## 9. Feature Scope

The application should be divided into these modules:

1. Authentication
2. Dashboard
3. Courses
4. Assignments
5. Deadlines / Calendar View
6. Notes
7. GPA Tracker
8. Study Sessions
9. Weekly Planner
10. Analytics / Insights
11. Settings

---

# 10. Module Details

## 10.1 Authentication

### Goal

Allow each student to have their own private academic workspace.

### Required features

- Sign up
- Sign in
- Sign out
- Protected dashboard routes
- User-specific data isolation

### Nice-to-have

- Profile page
- Avatar initials
- Basic account settings

### Do not overbuild

Avoid complex organization/team management in version 1.

---

## 10.2 Dashboard

### Goal

Give the student a clear overview of their academic situation.

### Dashboard should show

- active courses count
- upcoming assignments
- overdue assignments
- upcoming deadlines this week
- GPA estimate card
- study hours this week
- weekly progress summary
- quick actions

### Suggested dashboard widgets

- `Today's Focus`
- `Upcoming Deadlines`
- `Current GPA Estimate`
- `Study Hours This Week`
- `Assignment Completion Rate`
- `Course Load Overview`

### UX expectation

The dashboard should be the most visually impressive page.

It should be portfolio-ready with charts, cards, icons, and useful data summaries.

---

## 10.3 Courses

### Goal

Let the student manage all courses for the current semester.

### Course fields

- course title
- course code
- instructor name
- credit hours
- semester
- color label
- status: active, completed, archived
- optional description

### Course features

- create course
- edit course
- delete/archive course
- view course detail page
- see assignments related to a course
- see notes related to a course
- see grade components related to a course

### Course detail page should include

- course overview
- assignments list
- notes list
- grade/GPA components
- study sessions linked to that course

---

## 10.4 Assignments

### Goal

Track academic tasks and submissions.

### Assignment fields

- title
- description
- course
- due date
- priority: low, medium, high
- status: not started, in progress, submitted, overdue
- estimated time
- actual time spent
- optional attachment/link

### Assignment features

- create assignment
- edit assignment
- delete assignment
- mark as in progress
- mark as submitted
- filter by course
- filter by priority
- filter by status
- sort by due date

### UX expectation

Assignments should have clear visual status:

- overdue = danger style
- due soon = warning style
- submitted = success style
- in progress = neutral/primary style

---

## 10.5 Deadlines / Calendar View

### Goal

Help students see upcoming academic pressure.

### Required views

- list view for deadlines
- weekly deadline view
- optional monthly calendar-style view if feasible

### Deadline data sources

Deadlines come mainly from assignments.

Possible future extension:

- quizzes
- exams
- presentations
- project milestones

### UX expectation

The deadline page should answer:

```txt
What is coming next, and what needs my attention first?
```

---

## 10.6 Notes

### Goal

Allow students to save structured notes connected to courses.

### Note fields

- title
- course
- content
- tags
- pinned status
- created date
- updated date

### Note features

- create note
- edit note
- delete note
- pin note
- filter by course
- search notes
- tag notes

### Editor expectation

Use a simple markdown-style editor or rich textarea.

Do not build a full Notion clone.

### Nice-to-have

- markdown preview
- note cards
- course-specific notes section

---

## 10.7 GPA Tracker

### Goal

Help the student calculate and estimate academic performance.

### Required functionality

- define courses with credit hours
- enter grade or grade points
- calculate semester GPA
- show GPA estimate
- allow incomplete courses to remain ungraded

### GPA model options

Use a simple and transparent grading model in version 1:

```txt
Course GPA contribution = grade_point * credit_hours
Semester GPA = total weighted grade points / total credit hours
```

### Suggested grade scale

Use configurable grade points:

- A / 4.00
- A- / 3.67
- B+ / 3.33
- B / 3.00
- B- / 2.67
- C+ / 2.33
- C / 2.00
- D / 1.00
- F / 0.00

Allow manual grade point entry if possible.

### UX expectation

The GPA page should be simple, transparent, and visually clear.

Do not make claims about official university grading unless the user configures the scale.

---

## 10.8 Study Sessions

### Goal

Track focused study time by course.

### Study session fields

- course
- title/topic
- date
- start time
- end time
- duration
- focus rating: 1 to 5
- notes/reflection

### Required features

- log study session
- view study history
- total hours by course
- weekly study hours
- average focus rating

### Nice-to-have

- timer mode
- Pomodoro-style session mode

### Scope warning

Timer mode is optional. Manual logging is enough for MVP.

---

## 10.9 Weekly Planner

### Goal

Help students plan their academic week.

### Required features

- weekly view: Monday to Sunday
- add planned tasks/study blocks
- connect plan items to course or assignment
- mark planned item as done
- show weekly completion percentage

### Planner item fields

- title
- day
- time block
- course optional
- assignment optional
- status: planned, completed, skipped
- priority

### UX expectation

This should feel like a clean academic command center.

The weekly planner should be visually structured and easy to scan.

---

## 10.10 Analytics / Insights

### Goal

Give useful academic productivity insights without overcomplicating.

### Required analytics

- assignment completion rate
- study hours per week
- study hours by course
- upcoming workload count
- overdue assignment count
- GPA estimate

### Suggested charts

- bar chart: study hours by course
- line chart: study hours over days/week
- donut/progress chart: assignment status distribution

### Avoid

Do not add fake predictive analytics or AI-generated insights in version 1.

---

## 10.11 Settings

### Goal

Allow basic personalization.

### Settings

- user profile name
- default semester
- default grade scale optional
- theme preference optional

---

# 11. Recommended Tech Stack

## 11.1 Frontend

Preferred:

- Next.js App Router
- TypeScript
- Tailwind CSS
- Shadcn UI
- React Hook Form
- Zod
- Recharts
- dnd-kit if drag/drop is needed

## 11.2 Backend

Preferred options:

### Option A: Supabase-based stack

- Supabase Auth
- Supabase Postgres
- Supabase Row Level Security
- Next.js server actions / route handlers

### Option B: Prisma-based stack

- PostgreSQL
- Prisma ORM
- Auth.js / Clerk / Supabase Auth
- Next.js API routes or server actions

## 11.3 Suggested choice for this project

Use this stack unless changed later:

```txt
Next.js + TypeScript + Tailwind + Shadcn UI + Supabase Auth + Supabase Postgres + Row Level Security + Recharts
```

Reason:

- fast SaaS development
- built-in auth and Postgres
- good fit for user-owned data
- less backend boilerplate
- strong portfolio value

---

# 12. Data Model Draft

This is a conceptual model. Codex should refine it later before implementation.

## 12.1 User

Handled by authentication provider.

Important relation:

```txt
Every academic record belongs to one authenticated user.
```

---

## 12.2 Course

```txt
id
user_id
title
code
instructor
credit_hours
semester
color
status
created_at
updated_at
```

Relations:

- one course has many assignments
- one course has many notes
- one course has many study sessions
- one course has one or many grade records

---

## 12.3 Assignment

```txt
id
user_id
course_id
title
description
due_date
priority
status
estimated_minutes
actual_minutes
link
created_at
updated_at
```

---

## 12.4 Note

```txt
id
user_id
course_id
title
content
tags
is_pinned
created_at
updated_at
```

---

## 12.5 StudySession

```txt
id
user_id
course_id
title
session_date
start_time
end_time
duration_minutes
focus_rating
reflection
created_at
updated_at
```

---

## 12.6 PlannerItem

```txt
id
user_id
course_id optional
assignment_id optional
title
planned_day
start_time
end_time
priority
status
created_at
updated_at
```

---

## 12.7 GradeRecord

```txt
id
user_id
course_id
grade_label
grade_point
credit_hours
created_at
updated_at
```

---

# 13. Main Pages / Routes

Suggested route structure:

```txt
/
/login
/signup
/dashboard
/dashboard/courses
/dashboard/courses/[courseId]
/dashboard/assignments
/dashboard/deadlines
/dashboard/notes
/dashboard/gpa
/dashboard/study-sessions
/dashboard/weekly-planner
/dashboard/analytics
/dashboard/settings
```

---

# 14. UI Layout Requirements

## 14.1 Global app shell

Protected dashboard should have:

- sidebar navigation
- top header
- user profile menu
- theme toggle optional
- main content area
- responsive mobile navigation

## 14.2 Design style

The UI should feel:

- clean
- modern
- focused
- calm
- academic
- premium but not overloaded

## 14.3 Component expectations

Use reusable components for:

- stat cards
- page headers
- empty states
- course cards
- assignment cards
- status badges
- priority badges
- forms
- tables
- charts
- confirmation dialogs
- loading skeletons

---

# 15. MVP Definition

The MVP should include these working features:

```txt
Authentication
Dashboard summary
Course CRUD
Assignment CRUD
Notes CRUD
GPA calculator
Manual study session logging
Weekly planner CRUD
Basic analytics
Responsive UI
Deployment-ready setup
```

---

# 16. Version 1 Boundaries

Do not include in version 1:

- AI features
- LangChain
- VectorDB
- RAG
- multi-user teams
- payment system
- mobile app
- complex notification system
- official university integrations
- advanced calendar sync
- social features
- file-heavy document management

These can be future enhancements only.

---

# 17. Quality Bar

The finished project should include:

- clean architecture
- type-safe code
- form validation
- protected routes
- database security rules
- responsive design
- loading states
- empty states
- error states
- clean README
- screenshots
- deployment link
- seed/demo data if useful

---

# 18. Suggested Development Phases

## Phase 1: Planning and Architecture

Codex should help with:

- feature breakdown
- database schema proposal
- route structure
- component structure
- folder structure
- implementation plan

No code generation unless explicitly requested.

---

## Phase 2: Project Setup

Tasks:

- initialize Next.js project
- configure TypeScript
- configure Tailwind
- install Shadcn UI
- configure Supabase
- configure environment variables
- set up base layout

---

## Phase 3: Auth and App Shell

Tasks:

- sign up/sign in/sign out
- protected routes
- dashboard layout
- sidebar navigation
- topbar
- profile menu

---

## Phase 4: Database and Core CRUD

Tasks:

- courses table
- assignments table
- notes table
- study sessions table
- planner items table
- grade records table
- RLS policies
- CRUD UI for courses, assignments, and notes

---

## Phase 5: Dashboard and Analytics

Tasks:

- dashboard cards
- upcoming deadlines
- overdue detection
- assignment completion percentage
- study hours summary
- GPA estimate
- charts

---

## Phase 6: GPA, Study Sessions, Weekly Planner

Tasks:

- GPA calculator
- grade input UI
- study session logging
- weekly planner interface
- completion tracking

---

## Phase 7: Polish and Deployment

Tasks:

- empty states
- skeleton loaders
- error messages
- responsive testing
- seed data
- README
- screenshots
- deployment

---

# 19. Codex Operating Instructions

When working on this project, Codex should follow these rules:

## 19.1 Do not rush into implementation

Before generating code, Codex should first produce:

- architecture plan
- database schema
- folder structure
- route map
- implementation milestones

## 19.2 Keep scope controlled

Build a polished intermediate SaaS, not a giant enterprise system.

## 19.3 Prefer simple, maintainable solutions

Avoid unnecessary abstractions.

## 19.4 Use TypeScript properly

Avoid `any` unless absolutely necessary.

## 19.5 Validate forms

Use Zod or equivalent validation.

## 19.6 Prioritize security

Every database record must be scoped to the authenticated user.

If using Supabase, Row Level Security should protect user-owned records.

## 19.7 Make the UI portfolio-grade

The app should look good enough for:

- GitHub README screenshots
- LinkedIn post screenshots
- portfolio case study
- live demo

## 19.8 Ask before adding major features

Codex should not add AI, payments, teams, chat, notifications, or external integrations unless explicitly requested later.

---

# 20. Acceptance Criteria

The project is successful when:

- a user can sign up and access a private dashboard
- a user can create and manage courses
- a user can create and manage assignments
- upcoming and overdue assignments are visible
- notes can be created and linked to courses
- GPA can be calculated from courses and grade points
- study sessions can be logged
- weekly planning items can be created and completed
- dashboard analytics update from real user data
- UI is responsive and visually polished
- data is persisted in a real database
- user data is isolated securely
- the app can be deployed and demonstrated publicly

---

# 21. Portfolio Story

The final portfolio case study should communicate:

```txt
I built a SaaS-style academic productivity operating system for students to manage courses, assignments, deadlines, notes, GPA, study sessions, and weekly planning from one dashboard.
```

Important portfolio angles:

- product thinking
- database design
- authenticated SaaS architecture
- dashboard UI
- academic workflow modeling
- analytics and visualizations
- responsive frontend engineering
- deployment-ready full-stack development

---

# 22. README Expectations

The final GitHub README should include:

- project title
- short product description
- live demo link
- screenshots
- feature list
- tech stack
- database schema overview
- setup instructions
- environment variables
- known limitations
- future improvements
- author section

---

# 23. Future Enhancements

Only after MVP is complete, possible future features may include:

- exam tracker
- quiz tracker
- timetable builder
- Pomodoro timer
- email reminders
- calendar export
- public study templates
- semester archive
- dark mode
- mobile PWA
- file attachments

AI features should remain out of scope until the core SaaS product is complete.

---

# 24. First Task for Codex Later

When I am ready to start implementation, the first Codex task should be:

```txt
Read PROJECT_BRIEF.md carefully. Do not generate code yet. First produce a technical architecture plan for the Student Productivity OS, including recommended stack, folder structure, database schema, routes, core components, implementation phases, and risk points. Keep the scope intermediate and portfolio-grade.
```

---

# 25. Final Intent

This project should help me build a serious portfolio product that shows I can create a real SaaS-style web application, not just small tutorials or basic CRUD projects.

The final product should be useful, clean, technically structured, and visually impressive enough to share on LinkedIn, GitHub, and my personal portfolio.
