# Student Productivity OS Design System Plan

This document defines the visual system for Student Productivity OS before UI implementation begins.

The goal is a dashboard-first product that feels:

- modern
- clean
- student-focused
- SaaS-like
- premium but not overcomplicated
- responsive

The system is intended for `Tailwind CSS`, `shadcn/ui`, and `Motion` in React, but this document does not include implementation code.

## 1. Visual Direction

Student Productivity OS should feel like an academic command center rather than a generic admin panel.

The overall mood should be:

- calm and organized
- bright enough for long study sessions
- structured enough to feel productive
- polished enough to look like a serious SaaS product

The UI should balance three ideas:

- academic clarity
- friendly productivity
- lightweight premium styling

## 2. Color Palette

Use a semantic palette rather than many competing brand colors.

### Core brand palette

- `Ink` `#112033`
  Primary text, sidebar depth, chart anchors
- `Slate` `#5E6B7A`
  Secondary text and quiet labels
- `Mist` `#F4F7FB`
  App background
- `Paper` `#FFFFFF`
  Card and panel surface
- `Line` `#D9E2EC`
  Borders, dividers, input outlines
- `Ocean` `#2F6FED`
  Primary action color
- `Teal` `#2AA79B`
  Success, progress, study-related highlights
- `Amber` `#F2B84B`
  Warnings, due soon states, emphasis
- `Coral` `#E76F67`
  Overdue, errors, destructive emphasis
- `Plum` `#7B6EF6`
  Optional accent for analytics highlights only

### Background usage

- App shell background: `Mist`
- Main content cards: `Paper`
- Secondary panels: very light tinted surfaces based on `Mist`
- Sidebar: deep `Ink` with slightly lighter hover states

### Status colors

- Success: `Teal`
- Warning: `Amber`
- Danger: `Coral`
- Info: `Ocean`
- Neutral: `Slate`

### Color rules

- `Ocean` is the main action color.
- `Teal` should communicate progress and healthy momentum.
- `Amber` should be used sparingly so urgency still feels meaningful.
- `Coral` should be reserved for overdue and destructive states.
- `Plum` is an accent, not a second brand primary.

## 3. Typography Scale

The typography should feel modern and confident without becoming loud.

### Recommended font pairing

- Heading font: `Sora`
- Body font: `Instrument Sans`
- Mono/data font: `JetBrains Mono`

### Typography roles

- `Display`
  Used on landing page hero or major dashboard welcome header
- `Heading 1`
  Major page title
- `Heading 2`
  Section title
- `Heading 3`
  Widget title and modal title
- `Body Large`
  Intro copy and key summaries
- `Body`
  Default UI text
- `Body Small`
  Secondary metadata and helper text
- `Caption`
  Labels, chart support text, table meta
- `Data Mono`
  GPA values, time totals, course codes, chart numbers

### Suggested size scale

- Display: `40-48px`
- H1: `30-32px`
- H2: `24px`
- H3: `18-20px`
- Body Large: `16-18px`
- Body: `15-16px`
- Body Small: `13-14px`
- Caption: `12px`
- Mono/Data: `13-15px`

### Weight rules

- Headings: `600-700`
- Body: `400-500`
- Labels and tabs: `500-600`
- Numeric highlights: `600`

### Typography behavior

- Keep line lengths moderate.
- Avoid oversized headers inside the dashboard.
- Use tighter spacing for data-heavy cards and more generous spacing for empty states and page intros.

## 4. Spacing System

Use a clean 4px base scale with 8px rhythm for most layout decisions.

### Core spacing scale

- `4px`
- `8px`
- `12px`
- `16px`
- `20px`
- `24px`
- `32px`
- `40px`
- `48px`
- `64px`

### Layout usage

- Page padding desktop: `32px`
- Page padding tablet: `24px`
- Page padding mobile: `16px`
- Card internal padding: `20-24px`
- Dense stat card padding: `16-20px`
- Form vertical gap: `16px`
- Section gap: `24-32px`
- Dashboard grid gap: `20-24px`

### Spacing rule

If the screen feels crowded, increase vertical spacing before adding new visual decoration.

## 5. Border Radius Style

The product should feel soft and polished, not sharp or overly playful.

### Radius scale

- Small controls: `10px`
- Inputs and buttons: `12px`
- Cards and panels: `18px`
- Large feature cards and modals: `20-24px`
- Pills and badges: fully rounded

### Radius rule

Use rounded corners consistently across the app shell so the interface feels cohesive.

Do not mix sharp tables with very round cards unless there is a strong reason.

## 6. Card Style

Cards are the core visual building block of the product.

### Base card

- `Paper` surface
- soft `Line` border
- low-elevation shadow
- generous padding
- rounded `18px`

### Hover behavior

- subtle upward translation
- slightly stronger shadow
- border tint toward `Ocean` or section accent when interactive

### Card hierarchy

- Stat cards: compact, clear, number-first
- Section cards: standard information containers
- Feature cards: larger, more visual, used on dashboard hero widgets
- Utility cards: forms, notes, planner entries

### Card content structure

- concise header
- supportive metadata
- one clear visual focus
- optional footer action row

### Card rule

Avoid stacking too many nested cards inside one another. Prefer one strong card with clear internal sections.

## 7. Button Style

Buttons should feel confident, clean, and slightly premium.

### Primary button

- filled with `Ocean`
- white text
- medium shadow
- slightly brighter on hover

Use for:

- create actions
- save actions
- primary dashboard CTAs

### Secondary button

- soft tinted background
- dark text
- border or subtle fill

Use for:

- alternate actions
- less critical page controls

### Ghost button

- transparent background
- text-first with hover tint

Use for:

- row actions
- less intrusive tool actions

### Destructive button

- `Coral` emphasis
- reserved for delete and destructive confirmations

### Button shape and spacing

- consistent height across forms
- medium horizontal padding
- icon plus label combinations should feel balanced

### Button rule

Do not overload pages with multiple competing primary buttons. One primary action per area is enough.

## 8. Sidebar Style

The sidebar should feel like the structural backbone of the product.

### Sidebar look

- deep `Ink` background
- slightly lighter section dividers
- soft white or cool gray text
- active route highlighted with tinted pill or rounded rectangle

### Navigation item behavior

- icon on the left
- label with medium weight
- active state uses a stronger background and brighter label
- hover state should be subtle, not flashy

### Sidebar layout

- desktop width: around `272-288px`
- persistent on larger screens
- mobile version becomes a slide-over sheet

### Sidebar extras

- top area can hold logo/product mark
- lower area can hold profile menu and semester switcher

### Sidebar rule

Keep navigation labels short and predictable. This is a productivity product, not a marketing site.

## 9. Dashboard Widget Style

Dashboard widgets should be the most visually polished pieces in the app.

### Widget principles

- every widget should answer a clear student question
- visual hierarchy should be obvious within 2 seconds
- numbers should feel trustworthy and readable

### Widget types

- stat widgets
- chart widgets
- list widgets
- focus widgets
- progress widgets

### Widget look

- same base card system
- stronger internal hierarchy
- optional subtle tinted header band or icon tile
- progress bars and small trend labels when useful

### Hero widget

The main dashboard should include one larger hero-style widget such as:

- `Today's Focus`
- `Upcoming Deadlines`
- `Weekly Progress`

This widget can use a soft gradient surface, but it should remain readable and restrained.

### Widget rule

Do not make every card visually loud. Only one or two dashboard widgets should carry extra visual emphasis.

## 10. Form Style

Forms should feel calm, structured, and easy to complete quickly.

### Field behavior

- labels above fields
- helper text below only when useful
- visible error text close to the field
- no floating labels

### Input look

- `Paper` or lightly tinted surface
- soft border
- clear focus ring using `Ocean`
- rounded `12px`
- comfortable field height

### Form layout

- single-column by default
- two-column only for logically paired short fields on larger screens
- grouped sections for long forms

### Form copy style

- use plain language
- prefer student-friendly labels such as `Course Code`, `Due Date`, `Study Duration`

### Form rule

Reduce cognitive load by asking only what is needed. Advanced fields should be optional or tucked into secondary sections.

## 11. Table and List Style

The product should use a hybrid approach instead of forcing every data view into a dense enterprise table.

### Desktop behavior

- use clean tables for assignments, study history, and analytics summaries
- use card lists where content is more qualitative, like notes or deadlines

### Mobile behavior

- collapse tables into stacked list cards
- keep actions accessible without horizontal scrolling when possible

### Table style

- soft row dividers
- subtle row hover tint
- sticky headers for long tables where useful
- badges for status and priority
- avoid hard black gridlines

### List style

- clear left-aligned content hierarchy
- metadata grouped tightly
- right-side quick actions only when necessary

### Table/list rule

Readability matters more than data density. Keep rows breathable.

## 12. Empty State Style

Empty states should feel helpful, not generic.

### Empty state structure

- simple icon or abstract illustration
- clear title
- one-sentence explanation
- one primary CTA
- optional secondary tip

### Visual style

- centered within the containing card or page region
- soft neutral background or dotted outline container
- small color accent tied to the module

### Module examples

- Courses: encourage adding the first course
- Assignments: explain deadline tracking value
- Notes: suggest creating course-linked notes
- Weekly Planner: encourage planning the week ahead
- Analytics: explain that insights appear after activity is logged

### Empty state rule

Always tell the user what to do next.

## 13. Loading Skeleton Style

Loading states should preserve layout and reduce perceived waiting.

### Skeleton look

- soft neutral blocks
- subtle shimmer or pulse
- slightly rounded corners
- same spacing as final content

### Skeleton usage

- stat cards on dashboard load
- chart cards before data hydration
- table rows
- note card placeholders
- planner column placeholders

### Loading rule

Prefer skeletons over large spinners for page content. Use spinners only for compact inline actions.

## 14. Animation Rules

Motion should make the interface feel smooth and alive, not busy.

### Animation goals

- reduce abruptness
- improve hierarchy
- make interactions feel polished
- keep performance smooth

### Allowed transitions

- subtle fade-in
- slight upward slide-in
- soft scale on hover
- smooth opacity transitions for filters, dialogs, and menus

### Recommended timing

- micro interactions: `120-160ms`
- hover and focus transitions: `140-180ms`
- card or panel entrance: `180-240ms`
- modal and sheet transitions: `200-260ms`

### Motion usage by component

- Cards: small lift and shadow transition on hover
- Buttons: slight brightness or elevation change on hover
- Sidebar: smooth slide for mobile drawer
- Dialogs: fade plus small vertical shift
- Dashboard sections: light staggered reveal on first load only
- Planner interactions: use layout animation only when items reorder or expand

### Layout animation rule

Use layout animations only when they improve understanding, such as:

- planner item rearrangement
- expanding filter sections
- sidebar collapse

Do not use layout animation on every dashboard card.

### Accessibility and performance

- respect reduced-motion preferences
- keep animation distances short
- avoid large blur-heavy transitions
- avoid repeated entrance animations on every small state change

## 15. Dark Mode Rules

Dark mode should be optional and carefully tuned, not a simple color inversion.

### Dark mode philosophy

- keep the interface calm and readable
- use deep slate surfaces instead of pure black
- maintain strong contrast for study-heavy sessions

### Dark palette direction

- app background: deep blue-slate
- card surfaces: layered charcoal-slate
- borders: muted cool gray
- primary action: keep `Ocean` slightly softened
- success, warning, and danger colors should remain recognizable but less neon

### Dark mode behavior

- preserve the same spacing, hierarchy, and component shapes as light mode
- chart colors should be rebalanced for dark contrast
- shadows should be reduced and replaced with border contrast where needed

### Dark mode priorities

- text readability first
- chart legibility second
- accent beauty third

### Dark mode rule

Do not make the dark theme dramatically more saturated than the light theme.

## 16. Responsive Design Rules

The interface should remain dashboard-oriented across screen sizes.

### Desktop

- sidebar visible
- multi-column dashboard grid
- tables where appropriate

### Tablet

- slightly reduced grid complexity
- cards remain spacious
- forms can still use split fields selectively

### Mobile

- sidebar becomes sheet navigation
- dashboard collapses into a single-column flow
- tables become cards or simplified lists
- sticky top actions should remain minimal

### Responsive rule

Design mobile as a simplified dashboard experience, not a compressed desktop screen.

## 17. Design System Summary

Student Productivity OS should look like a focused academic workspace:

- crisp structure
- soft premium surfaces
- confident typography
- restrained color accents
- smooth but subtle motion
- highly readable dashboards

The final UI should help students feel in control, not visually overwhelmed.
