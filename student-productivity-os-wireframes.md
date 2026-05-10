# Student Productivity OS Screen-by-Screen Wireframes

This document defines textual wireframes for the main screens of Student Productivity OS.

It is intended to guide future UI implementation and interaction design.

No implementation code is included.

## 1. Global Screen Rules

### Public shell

Public pages should use a clean marketing/auth shell with:

- generous white space
- clear product messaging
- centered CTAs
- minimal distractions

### Dashboard shell

Protected pages should use a consistent application shell with:

- left sidebar navigation on desktop
- top header with page title and user actions
- main content area with cards and panels
- mobile slide-over navigation

### Common interaction rules

- one primary action per page header
- clear empty states that teach the next step
- route-level loading states for page skeletons
- section-level error handling where useful
- subtle motion only where it improves clarity

### Route assumptions

For the notes editor, use:

- `/dashboard/notes/new`
- `/dashboard/notes/[noteId]`

## 2. Public Screens

## 2.1 Landing Page

### Purpose of the screen

Introduce the product, explain the value, and drive sign-up.

### Main sections

- top navigation
- hero section
- product value strip
- feature highlights
- dashboard preview section
- student workflow section
- final CTA section
- footer

### Main components

- logo and nav links
- primary CTA button `Get Started`
- secondary CTA button `Sign In`
- hero headline and subtext
- screenshot/mockup frame
- feature cards
- small stat chips
- testimonial or credibility strip
- footer links

### Primary user actions

- open sign-up
- open sign-in
- scan features
- view product positioning

### Empty state

Not a data-driven page.

If screenshots or supporting assets are unavailable, show:

- hero copy
- product benefits
- CTA buttons

### Loading state

- skeleton hero image/mockup
- soft placeholder blocks for feature cards if content is CMS-driven later

### Error state

- if a marketing asset fails, keep the page usable with fallback text and CTA buttons
- no blocking error experience should appear on the landing page

### Mobile layout notes

- collapse into a single-column layout
- keep nav minimal with sign-in and sign-up actions visible
- move screenshot below hero copy
- stack feature cards vertically

### Animation notes

- hero copy fades and lifts in on load
- screenshot frame fades in slightly after hero text
- feature cards can reveal with a subtle stagger
- avoid scroll-heavy parallax effects

## 2.2 Login Page

### Purpose of the screen

Allow existing users to sign in quickly and confidently.

### Main sections

- brand header
- centered auth card
- alternate path to registration
- optional side brand panel on larger screens

### Main components

- product logo
- `Sign In` heading and helper text
- Clerk sign-in form
- forgot-password link if enabled
- link to register
- optional value summary panel on desktop

### Primary user actions

- sign in with existing credentials
- recover access
- switch to registration

### Empty state

Not a data-driven screen.

If no previous session exists, the default sign-in card is the normal state.

### Loading state

- auth card skeleton for first mount
- pending button state during submit

### Error state

- invalid credentials shown inline
- network failure shown as a compact error banner inside the auth card
- keep form fields intact after failure

### Mobile layout notes

- use a single centered auth card
- remove or collapse extra marketing side content
- keep the register link visible below the form

### Animation notes

- auth card fades and slides in lightly
- button hover should be subtle
- input focus transitions should be smooth and fast

## 2.3 Register Page

### Purpose of the screen

Create a new student account and start onboarding into the app.

### Main sections

- brand header
- centered auth card
- registration form area
- link back to sign in

### Main components

- logo
- `Create Account` heading
- brief value statement
- Clerk sign-up form
- sign-in link
- small trust/support text

### Primary user actions

- register
- switch to sign in

### Empty state

Not a data-driven screen.

The blank sign-up form is the normal state.

### Loading state

- card skeleton on first render if needed
- pending button state during registration

### Error state

- inline validation and auth provider errors
- preserve entered values where possible
- show a generic retry message for network issues

### Mobile layout notes

- keep the page centered and narrow
- avoid long supporting copy above the form
- move support text below the form

### Animation notes

- same entrance treatment as the login page
- avoid multi-step animation choreography

## 3. Dashboard Screens

## 3.1 Main Dashboard

### Purpose of the screen

Give the student a fast, useful overview of their academic situation.

### Main sections

- top header with welcome and semester context
- hero focus widget
- summary stat row
- upcoming deadlines panel
- study progress panel
- assignment completion panel
- quick actions panel

### Main components

- page title and semester switcher
- hero widget such as `Today's Focus` or `Upcoming Deadlines`
- stat cards
- deadline list card
- study hours chart card
- assignment status chart card
- quick action buttons
- recent activity or priority task mini list

### Primary user actions

- add a course
- add an assignment
- log a study session
- open the weekly planner
- open a course or assignment from summary widgets

### Empty state

First-time dashboard should show:

- welcome card
- explanation of what the app tracks
- three clear setup actions:
  add first course
  add first assignment
  log first study session

### Loading state

- skeleton hero widget
- skeleton stat cards
- chart placeholders
- list skeleton for deadlines

### Error state

- page-level fallback if the dashboard summary fails completely
- widget-level fallback cards if one data block fails
- retry action in the header or inside failed cards

### Mobile layout notes

- stack all widgets into a single column
- place the hero widget first
- keep quick actions near the top
- avoid tiny chart areas; use compact chart cards or simplified summaries

### Animation notes

- one-time staggered reveal for top widgets
- hover lift on interactive cards
- chart appearance should be a soft fade, not a dramatic draw-in

## 3.2 Courses Page

### Purpose of the screen

Let the student manage all semester courses in one place.

### Main sections

- page header with add action
- semester and status filters
- course summary strip
- course grid or list
- create/edit course panel

### Main components

- page title and `Add Course` button
- semester selector
- status tabs or chips
- course count summary
- course cards with title, code, instructor, status, and quick stats
- create/edit modal or slide-over

### Primary user actions

- create course
- edit course
- archive course
- open course detail page

### Empty state

- message explaining that courses organize the whole workspace
- primary CTA `Add Your First Course`

### Loading state

- course card skeleton grid
- filter bar skeleton

### Error state

- inline error card above the course list
- retry button
- preserve filters even if load fails

### Mobile layout notes

- use stacked course cards
- keep filters as scrollable chips or a compact sheet
- put `Add Course` in the page header or as a sticky bottom action if needed

### Animation notes

- card hover lift on desktop
- add/edit panel slides in smoothly
- list filtering should fade content lightly instead of snapping

## 3.3 Course Detail Page

### Purpose of the screen

Act as the mini workspace for one course.

### Main sections

- breadcrumb and course header
- course overview summary
- assignments section
- notes section
- study sessions summary
- GPA/grade section
- related tasks or upcoming plan items

### Main components

- breadcrumb
- course title, code, color tag, status badge
- edit course button
- summary stat cards
- linked assignment list
- recent notes preview
- study hours summary card
- GPA mini panel
- quick action buttons for adding linked records

### Primary user actions

- edit course
- add assignment
- add note
- log study session
- add GPA entry
- open related records

### Empty state

Each subsection should support its own empty state:

- no assignments yet
- no notes yet
- no study sessions yet
- no grade entries yet

Each empty state should include a context-aware CTA.

### Loading state

- skeleton breadcrumb and header
- summary card skeletons
- subsection card skeletons

### Error state

- not-found or unauthorized state if the course is invalid
- subsection fallback if a linked list fails

### Mobile layout notes

- keep the header compact
- stack overview cards vertically
- convert subsections into an accordion or clearly separated stacked sections

### Animation notes

- section cards can fade in on load
- accordion or tab transitions should be subtle
- action buttons can use light hover feedback only

## 3.4 Assignments Page

### Purpose of the screen

Help the student manage academic work with strong visibility into urgency and progress.

### Main sections

- page header
- search, filter, and sort toolbar
- quick summary chips
- assignments table or list
- create/edit assignment panel

### Main components

- `Add Assignment` button
- search input
- filters for course, priority, and status
- sort control
- assignment rows or cards
- due date labels
- status badges
- priority badges
- row actions

### Primary user actions

- create assignment
- edit assignment
- mark in progress
- mark submitted
- delete assignment
- filter and sort assignments

### Empty state

- message explaining that assignments drive deadlines and progress tracking
- CTA `Create First Assignment`

Filtered empty state:

- `No assignments match your current filters`

### Loading state

- toolbar skeleton
- table row skeletons on desktop
- stacked card skeletons on mobile

### Error state

- list load failure with retry button
- form submission error shown in the assignment panel

### Mobile layout notes

- use assignment cards instead of dense tables
- keep status and due date highly visible
- move filters into a bottom sheet or compact control row

### Animation notes

- row hover tint on desktop
- status updates should transition smoothly
- filter changes should use quick fade transitions

## 3.5 Deadlines Page

### Purpose of the screen

Show what is coming next and what needs attention first.

### Main sections

- page header
- urgency summary row
- this week deadlines section
- upcoming grouped deadlines section
- manual deadline action area

### Main components

- summary cards such as `Due This Week` and `Overdue`
- date-grouped deadline list
- timeline-style markers or separators
- course chips
- urgency badges
- `Add Deadline` button for manual deadlines

### Primary user actions

- review upcoming deadlines
- add a manual deadline
- mark a deadline completed or missed
- open linked assignment or course

### Empty state

- reassuring message that no deadlines are scheduled
- CTA to add a manual deadline or create an assignment

### Loading state

- grouped list skeleton with date headers
- summary card placeholders

### Error state

- deadline list failure with retry
- keep page header and add action available even if data fails

### Mobile layout notes

- use stacked deadline cards grouped by date
- keep summary cards compact
- avoid horizontal timeline layouts

### Animation notes

- grouped lists can fade in section by section
- deadline cards can lightly highlight on hover or tap
- no complex calendar transitions in MVP

## 3.6 Notes Page

### Purpose of the screen

Give the student a searchable, course-linked note library.

### Main sections

- page header
- search and filter row
- pinned notes section
- all notes grid or list
- create note action area

### Main components

- `New Note` button
- search input
- course filter
- tag filter chips
- pinned note cards
- standard note cards with title, course, tags, and preview text

### Primary user actions

- create note
- open note editor
- pin or unpin note
- delete note
- search and filter notes

### Empty state

- explain that notes can be linked to courses and used for lecture summaries or study prep
- CTA `Create First Note`

Filtered empty state:

- `No notes match your search`

### Loading state

- note card skeletons
- filter row skeleton

### Error state

- notes grid load failure with retry
- maintain search/filter UI if possible

### Mobile layout notes

- single-column note cards
- sticky `New Note` action if useful
- keep search visible near the top

### Animation notes

- note cards lift slightly on hover
- filter results crossfade quickly
- pinned state changes can animate icon or badge subtly

## 3.7 Note Editor Page

### Purpose of the screen

Allow the student to create, edit, and organize a note.

### Main sections

- top editor bar
- note metadata row
- main writing area
- optional preview area or preview toggle
- save state area

### Main components

- back button
- title input
- course selector
- tags input
- pin toggle
- markdown-style textarea or editor surface
- preview toggle
- save button
- delete button when editing an existing note
- save status text

### Primary user actions

- write or edit note content
- assign the note to a course
- add tags
- pin the note
- save changes
- delete note

### Empty state

For new notes:

- blank editor with placeholder prompts such as lecture summary, study points, or exam prep outline

### Loading state

- title field skeleton
- metadata control skeletons
- editor area placeholder

### Error state

- save error banner near the top
- field validation near metadata controls
- not-found state if editing a missing note

### Mobile layout notes

- single-column editor
- keep actions in a sticky top or bottom bar
- preview should be toggle-based rather than split-screen

### Animation notes

- fade transition between edit and preview
- save confirmation can use a tiny status fade
- avoid heavy editor animations

## 3.8 GPA Page

### Purpose of the screen

Help the student estimate and understand semester GPA.

### Main sections

- page header with semester selector
- GPA summary hero card
- grade scale info panel
- GPA course list or table
- add/edit grade entry area

### Main components

- semester switcher
- big GPA value card
- credit hours summary
- weighted points summary
- grade scale legend
- GPA course table or cards
- projected vs confirmed badges
- add course grade button

### Primary user actions

- select semester
- add or edit GPA course entry
- mark grade entries as projected
- remove GPA course entry

### Empty state

- explain that GPA appears after course grades are entered
- CTA `Add First Grade Entry`

### Loading state

- GPA summary skeleton
- table skeleton
- grade scale panel skeleton

### Error state

- load failure with retry
- calculation or save error shown near the GPA panel

### Mobile layout notes

- show summary card first
- convert the table into stacked GPA course cards
- collapse grade scale information into an accordion

### Animation notes

- GPA value changes can animate softly
- row additions use a short fade and slide
- avoid flashy counting animations

## 3.9 Study Sessions Page

### Purpose of the screen

Track study time, review session history, and understand focus habits.

### Main sections

- page header
- weekly summary row
- study history section
- course breakdown section
- quick log form or modal

### Main components

- `Log Study Session` button
- stat cards for weekly hours and average focus
- date and course filters
- session list or table
- chart for study hours by course
- chart for recent study trend
- study session form modal or sheet

### Primary user actions

- log study session
- edit session
- delete session
- filter history

### Empty state

- explain that study analytics appear after logging sessions
- CTA `Log First Study Session`

### Loading state

- stat card skeletons
- chart skeletons
- history list skeleton

### Error state

- section-level fallback for charts
- history load failure with retry
- form save error inside modal or sheet

### Mobile layout notes

- stack summary cards vertically
- show quick log action near the top
- replace wide tables with session cards

### Animation notes

- quick log sheet slides in smoothly
- charts fade in
- session rows use subtle hover or tap feedback

## 3.10 Weekly Planner Page

### Purpose of the screen

Help the student plan the week from Monday to Sunday and track completion.

### Main sections

- page header with week navigation
- weekly summary strip
- planner board
- linked tasks/assignments helper area
- add/edit planner item panel

### Main components

- week switcher
- progress bar or completion summary card
- seven day columns on desktop
- planner item cards
- item status controls
- filters for course or priority if needed
- add item button
- planner item modal or sheet

### Primary user actions

- create planner item
- edit planner item
- mark item completed
- mark item skipped
- open linked assignment, course, or task

### Empty state

- explain that planning the week helps balance study blocks and deadlines
- CTA `Plan This Week`

### Loading state

- week header skeleton
- day column skeletons
- progress summary skeleton

### Error state

- planner load failure with retry
- item save error shown inside the planner item panel

### Mobile layout notes

- switch from seven columns to stacked day sections
- allow day-by-day navigation or accordions
- keep add-item action easy to reach

### Animation notes

- use layout animation only when items expand or move between states
- day sections can reveal softly on initial load
- avoid over-animating the planner grid

## 3.11 Settings Page

### Purpose of the screen

Let the student manage profile, academic defaults, and display preferences.

### Main sections

- page header
- profile card
- academic preferences card
- appearance card
- account actions card

### Main components

- avatar or initials
- name and email fields or account summary
- default semester selector
- grade scale preference controls
- theme preference controls
- save button
- sign out button
- `Manage Account` link for Clerk-hosted account management

### Primary user actions

- update preferences
- change theme preference
- open account management
- sign out

### Empty state

- if the profile is incomplete, show a lightweight setup form with defaults

### Loading state

- stacked settings card skeletons
- pending button state during save

### Error state

- page load failure with retry
- save error shown inline in the relevant settings card

### Mobile layout notes

- stack all setting cards in one column
- keep save actions close to the edited card or section
- avoid overly wide preference controls

### Animation notes

- settings cards can fade in on load
- theme toggle transitions should feel smooth but restrained
- inline save confirmation can fade in and out quietly

## 4. Final Wireframe Summary

These wireframes define a product that should feel:

- structured
- calm
- productive
- dashboard-first
- responsive
- portfolio-ready

The key UX principle across all screens is simple:

show the student what matters now, make actions obvious, and keep every state polished.
