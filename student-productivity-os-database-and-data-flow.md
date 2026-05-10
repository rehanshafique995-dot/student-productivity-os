# Student Productivity OS Database Schema Notes and Route Data Flow

This document explains the Prisma schema, the main model relationships, validation expectations, route-level data flow, and the security rules for user-owned data.

The implementation-ready schema lives in [prisma/schema.prisma](D:/Projects/codex_rileybrown_tutorial/prisma/schema.prisma).

## 1. Model Overview

### User

Purpose:

- local application user record that maps one app user to one Clerk user

Why it exists:

- gives the app a stable internal primary key
- keeps application data independent from direct auth provider structure

### Profile

Purpose:

- user preferences and lightweight account settings

Examples:

- full name
- default semester
- theme preference
- default GPA scale

### Course

Purpose:

- represents a class the student is taking in a semester

Owns or connects to:

- assignments
- deadlines
- notes
- study sessions
- GPA course rows
- tasks
- weekly plan items

### Assignment

Purpose:

- graded academic work with due dates, status, and time estimates

Important design choice:

- assignment status does not include `overdue`
- overdue is computed from `dueAt` plus submission state

### Deadline

Purpose:

- a dedicated due-event model for the deadlines view

Why it is separate from Assignment:

- allows manual deadlines that are not assignments
- supports a cleaner timeline and calendar-focused route
- still supports one-to-one syncing from assignments when needed

### Note

Purpose:

- course-linked academic notes

Design note:

- course relation is optional so students can keep general semester notes too

### StudySession

Purpose:

- logs focused study time per course

Useful for:

- weekly study totals
- study history
- analytics by course

### WeeklyPlan

Purpose:

- the parent record for one academic week

Design rule:

- one weekly plan per user per `weekStart`

### WeeklyPlanItem

Purpose:

- an individual planned study block or task inside a week

Can optionally link to:

- a course
- an assignment
- a task

### GPARecord

Purpose:

- the semester-level GPA calculation container

Why it exists:

- groups GPA rows by semester
- stores the active grading scale and calculated summary

### GPACourse

Purpose:

- one course row inside a GPA calculation

Why it exists:

- allows projected GPA scenarios
- preserves a course snapshot even if course metadata changes later

### Task

Purpose:

- a smaller action item that may or may not belong to an assignment

Good use cases:

- assignment subtasks
- study prep actions
- course admin reminders

## 2. Relationship Summary

Main ownership tree:

- `User` has one `Profile`
- `User` has many `Course`
- `User` has many `Assignment`
- `User` has many `Deadline`
- `User` has many `Note`
- `User` has many `StudySession`
- `User` has many `WeeklyPlan`
- `User` has many `WeeklyPlanItem`
- `User` has many `GPARecord`
- `User` has many `GPACourse`
- `User` has many `Task`

Course-centered relationships:

- `Course` has many `Assignment`
- `Course` has many `Deadline`
- `Course` has many `Note`
- `Course` has many `StudySession`
- `Course` has many `Task`
- `Course` has many `WeeklyPlanItem`
- `Course` has many `GPACourse`

Assignment-centered relationships:

- `Assignment` belongs to one `Course`
- `Assignment` can have one synced `Deadline`
- `Assignment` can have many `Task`
- `Assignment` can appear in many `WeeklyPlanItem`

Planning relationships:

- `WeeklyPlan` has many `WeeklyPlanItem`
- `WeeklyPlanItem` can optionally link to `Course`
- `WeeklyPlanItem` can optionally link to `Assignment`
- `WeeklyPlanItem` can optionally link to `Task`

GPA relationships:

- `GPARecord` belongs to one user and one semester
- `GPARecord` has many `GPACourse`
- `GPACourse` can optionally link back to a `Course`

## 3. Validation Notes

These rules should be enforced in Zod schemas and server actions, even when they are not fully enforced by the database.

### User and Profile

- `email` should be normalized to lowercase before persistence
- `timezone` should be a valid IANA timezone string
- `defaultSemester` should follow one display convention such as `Fall 2026`

### Course

- `title` should be required and trimmed
- `code` should be required and normalized to uppercase
- `creditHours` should be a positive integer
- `color` should be a valid token or hex value if custom colors are allowed
- `userId + code + semester` must remain unique

### Assignment

- `title` is required
- `dueAt` is required
- `estimatedMinutes` and `actualMinutes` should be zero or positive
- if `status = SUBMITTED`, set `submittedAt`
- `submissionUrl` should be validated as a URL when present

### Deadline

- `title` and `dueAt` are required
- if `source = ASSIGNMENT_SYNC`, `assignmentId` should be present
- if a deadline is linked to an assignment, the due date should stay in sync with assignment edits

### Note

- `title` and `content` are required
- tags should be trimmed and normalized
- pinned state is just a boolean and should not require a separate ordering system in MVP

### StudySession

- `durationMinutes` must be greater than zero
- `focusRating` should be between 1 and 5 when present
- if both `startedAt` and `endedAt` exist, `endedAt` must be after `startedAt`

### WeeklyPlan and WeeklyPlanItem

- `weekStart` should be normalized to the start of the academic week
- `weekEnd` should be derived from `weekStart`
- `plannedDate` must fall within the parent weekly plan range
- if both `startsAt` and `endsAt` exist, `endsAt` must be after `startsAt`
- `estimatedMinutes` should be zero or positive

### GPARecord and GPACourse

- `creditHours` must be positive
- `gradePoint` should be within the configured grading scale bounds
- `calculatedGpa` and `totalQualityPoints` should be recomputed by the server, not trusted from the client

### Task

- `title` is required
- `estimatedMinutes` and `actualMinutes` should be zero or positive
- if `status = DONE`, set `completedAt`
- if linked to an assignment, the assignment must belong to the same user

## 4. Security and User Ownership Notes

### Core rule

Every private record includes `userId`.

That means every read, update, and delete should be scoped by:

- the authenticated user
- the record ID

Example access pattern:

- find course where `id = courseId` and `userId = currentUserId`
- never query by `id` alone for private records

### Auth flow

- use Clerk `auth()` server-side in layouts, server components, route handlers, and server actions
- map `clerkUserId` to the local `User` row
- create the local `User` and `Profile` if they do not exist yet

### Parent-child ownership checks

Because many models include both a `userId` and a relation, the server must verify both:

- the child record's `userId`
- the referenced parent record belongs to the same user

Examples:

- a new assignment's `courseId` must point to a course owned by the current user
- a new weekly plan item's `assignmentId` must point to an assignment owned by the current user
- a GPA course row's `courseId` must point to a course owned by the current user

### Deletion rules

- deleting a user cascades all private data
- deleting a course cascades tightly coupled data like assignments and study sessions
- some optional relations use `SetNull` so history rows can survive deletion gracefully

Examples:

- a deleted course should not necessarily delete notes or GPA snapshots if the product wants historical continuity
- a deleted assignment can null out references from weekly plan items instead of destroying plan history

## 5. Route-by-Route Data Flow

This section maps each route to the main reads and writes it should own.

## 5.1 Public Routes

### `/`

Reads:

- none required from the app database

Writes:

- none

### `/sign-in`

Reads:

- Clerk only

Writes:

- none directly to the app database

Post-auth step:

- on first authenticated app access, bootstrap local `User` and `Profile`

### `/sign-up`

Reads:

- Clerk only

Writes:

- none directly to the app database

Post-auth step:

- on first authenticated app access, bootstrap local `User` and `Profile`

## 5.2 Shared Protected Layout

### `/dashboard/*`

Every protected request should do this first:

1. authenticate with Clerk server-side
2. resolve the local `User` row by `clerkUserId`
3. create `User` and default `Profile` if missing
4. load lightweight shell data such as `Profile.defaultSemester`

## 5.3 Protected Route Data Flow

### `/dashboard`

Reads:

- `Profile` for default semester and preferences
- `Course` count for active courses
- `Assignment` for upcoming and overdue work
- `Deadline` for near-term due events
- `StudySession` totals for the current week
- `WeeklyPlan` and `WeeklyPlanItem` for weekly completion
- `GPARecord` for current semester GPA
- `Task` for open quick-focus items

Writes:

- none by default
- quick actions may create `Course`, `Assignment`, `Task`, or `StudySession`

### `/dashboard/courses`

Reads:

- all `Course` rows for the current user, typically filtered by semester and status

Writes:

- create `Course`
- update `Course`
- archive `Course`

Important checks:

- enforce `userId + code + semester` uniqueness

### `/dashboard/courses/[courseId]`

Reads:

- `Course`
- linked `Assignment`
- linked `Deadline`
- linked `Note`
- linked `StudySession`
- linked `Task`
- linked `GPACourse`
- linked `WeeklyPlanItem` for upcoming planned work

Writes:

- course updates
- context-aware creates for assignment, note, task, study session, and GPA course row

Important checks:

- route lookup must use both `courseId` and `userId`

### `/dashboard/assignments`

Reads:

- `Assignment` list for the user
- `Course` options for filters and form selects

Writes:

- create `Assignment`
- update `Assignment`
- submit `Assignment`
- delete `Assignment`

Sync behavior:

- when an assignment is created with a due date, create or upsert a linked `Deadline`
- when an assignment due date changes, update the linked `Deadline`
- when an assignment is deleted, cascade the synced `Deadline`

### `/dashboard/deadlines`

Reads:

- `Deadline` list grouped by upcoming date windows
- optional joined `Course` and `Assignment` context

Writes:

- create manual `Deadline`
- update `Deadline`
- mark `Deadline` completed, missed, or canceled

Important distinction:

- assignment-synced deadlines should usually be edited through the assignment flow
- manual deadlines can be edited directly here

### `/dashboard/notes`

Reads:

- `Note` list
- `Course` options for filtering and linking

Writes:

- create `Note`
- update `Note`
- pin or unpin `Note`
- delete `Note`

### `/dashboard/gpa`

Reads:

- the active `GPARecord` for the selected semester
- all `GPACourse` rows in that record
- `Course` data for available semester courses
- `Profile.defaultGradeScale` fallback when a record-specific grading scale is absent

Writes:

- create or upsert `GPARecord`
- create, update, or remove `GPACourse`
- recalculate and persist `totalCredits`, `totalQualityPoints`, and `calculatedGpa`

Important logic:

- only the server should calculate GPA summary fields
- if a GPACourse is linked to a Course, its `userId` and `courseId` must match the current user

### `/dashboard/study-sessions`

Reads:

- `StudySession` history
- `Course` options for logging
- aggregated weekly and per-course study totals

Writes:

- create `StudySession`
- update `StudySession`
- delete `StudySession`

Important logic:

- analytics should derive from session rows rather than from cached counters

### `/dashboard/weekly-planner`

Reads:

- current week's `WeeklyPlan`
- current week's `WeeklyPlanItem`
- candidate `Assignment` rows for planning
- candidate `Task` rows for planning
- `Course` context for labels and filters

Writes:

- create or upsert `WeeklyPlan` for the selected week
- create `WeeklyPlanItem`
- update `WeeklyPlanItem`
- mark `WeeklyPlanItem` completed or skipped
- optionally create ad hoc `Task` records from planner capture

Important logic:

- there should be one `WeeklyPlan` per user per `weekStart`
- planner item links are optional, so an item can survive even if its source record is removed later

### `/dashboard/analytics`

Reads:

- `Assignment` for completion and overdue metrics
- `StudySession` for weekly and per-course charts
- `Deadline` for workload counts
- `WeeklyPlanItem` for plan completion metrics
- `GPARecord` for GPA summary
- `Course` for grouping labels

Writes:

- none

Design note:

- keep analytics derived from source records
- do not add a separate analytics warehouse in MVP

### `/dashboard/settings`

Reads:

- `User`
- `Profile`

Writes:

- update `User` display data
- update `Profile` preferences

## 6. Notes on the Task Model

There is no dedicated `/dashboard/tasks` route in the current MVP route map.

That is intentional.

The `Task` model is still useful because it supports:

- dashboard quick-focus items
- assignment subtasks
- planner-linked academic actions
- course-level admin reminders

If a dedicated tasks page is added later, the schema already supports it without needing a redesign.
