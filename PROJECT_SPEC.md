# PROJECT_SPEC.md

# Ticket Management System

## Overview

This project is an internal Ticket Management System for a software development team.

The goal is to allow authenticated users to create, manage, track and complete development tickets while maintaining a complete activity history.

The application must be production-ready, maintainable and scalable.

---

# Tech Stack

- Next.js 15
- App Router
- TypeScript
- TailwindCSS
- shadcn/ui
- Supabase
- @supabase/ssr
- React Hook Form
- Zod
- Lucide React
- Sonner
- date-fns
- xlsx

---

# Development Rules

## General

- Never use mock data.
- Never use `any`.
- Never create duplicate code.
- Follow SOLID principles.
- Keep components reusable.
- Keep files under 300 lines whenever possible.
- Prefer composition over inheritance.
- Every feature must compile successfully before continuing.

---

# Supabase

Use the existing configuration only.

Already available:

src/lib/supabase/client.ts

src/lib/supabase/server.ts

src/lib/supabase/middleware.ts

Never recreate another Supabase client.

Environment Variables

NEXT_PUBLIC_SUPABASE_URL

NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

---

# Database

## profiles

| Column | Type |
|---------|------|
| id | UUID |
| username | TEXT |
| full_name | TEXT |
| email | TEXT |
| role | TEXT |
| created_at | TIMESTAMP |

---

## tickets

| Column | Type |
|---------|------|
| id | UUID |
| ticket_no | TEXT |
| title | TEXT |
| description | TEXT |
| priority | TEXT |
| status | TEXT |
| created_by | UUID |
| assigned_to | UUID |
| created_at | TIMESTAMP |
| accepted_at | TIMESTAMP |
| completed_at | TIMESTAMP |
| updated_at | TIMESTAMP |
| due_date | TIMESTAMP |
| estimated_hours | NUMERIC |

---

## completion_logs

| Column | Type |
|---------|------|
| id | UUID |
| ticket_id | UUID |
| completed_by | UUID |
| comment | TEXT |
| github_commit | TEXT |
| github_pr | TEXT |
| hours_taken | NUMERIC |
| attachment_url | TEXT |
| created_at | TIMESTAMP |
| completed_at | TIMESTAMP |

---

## ticket_activity

| Column | Type |
|---------|------|
| id | UUID |
| ticket_id | UUID |
| user_id | UUID |
| action | TEXT |
| details | TEXT |
| action_by_name | TEXT |
| created_at | TIMESTAMP |

---

# Authentication

Use Supabase Authentication.

Requirements

- Login
- Signup
- Logout
- Protected Routes
- Session Persistence

After signup

Automatically create a row in the profiles table.

---

# Application Pages

/login

/dashboard

/tickets/new

/tickets/[id]

---

# Dashboard

Dashboard contains

- Sidebar
- Navbar
- Statistics Cards
- Tabs

Statistics

- Open Tickets
- In Progress
- Closed
- Total Tickets

Tabs

- Open
- In Progress
- Closed

---

# Ticket Workflow

## Create Ticket

Fields

- Title
- Description
- Priority
- Due Date
- Estimated Hours

Automatically

- Status = Open
- Creator = Logged in user

Insert activity log

---

## Open Ticket

Display

- Ticket Number
- Title
- Priority
- Creator
- Created Date

Button

Accept Ticket

When accepted

assigned_to = authenticated user

status = In Progress

accepted_at = current timestamp

Insert activity log

---

## In Progress

Display assigned tickets.

Button

Complete Ticket

---

## Complete Ticket

Modal

Fields

- Comment
- Github Commit
- Github PR
- Hours Taken
- Attachment URL

Validation

Comment is required.

Github Commit OR Github PR is required.

On submit

Insert completion_logs

Update ticket

status = Closed

completed_at = current timestamp

Insert activity log

---

# Closed Tickets

Display

- Ticket Number
- Title
- Completed By
- Completed Date
- Comment
- Github Commit
- Github PR

---

# Ticket Details

Display

- Ticket Information
- Completion Log
- Activity Timeline

Timeline

- Created
- Accepted
- Completed

---

# Search

Support search by

- Ticket Number
- Title
- Developer

---

# Filters

Support

- Priority
- Status
- Developer

---

# Export

Support

- CSV
- Excel

Export

- Tickets
- Completion Logs
- Activity Logs

---

# Architecture

src/

app/

components/

hooks/

services/

types/

lib/

---

# Services

Only service files communicate with Supabase.

Required

- auth.service.ts
- ticket.service.ts
- profile.service.ts
- activity.service.ts
- completion.service.ts

Components must never query Supabase directly.

---

# Forms

Use

- React Hook Form
- Zod

Never submit unvalidated data.

---

# UI

Requirements

- Modern
- Professional
- Responsive
- Dark Mode
- Rounded Cards
- Loading Skeletons
- Empty States
- Error States

---

# Performance

- Use Server Components by default.
- Use Client Components only when necessary.
- Avoid duplicate fetches.
- Use optimistic updates when appropriate.
- Revalidate data after mutations.

---

# Error Handling

Every feature must

- Handle loading
- Handle empty data
- Handle API errors
- Handle validation errors

---

# Code Quality

- No placeholder code.
- No TODO implementations.
- No incomplete components.
- No duplicated business logic.
- Strong typing everywhere.

---

# Build Process

Implement one feature at a time.

After every feature

- Run lint
- Run build
- Fix every error
- Stop

Wait for the next instruction before implementing another feature.

Never generate the entire application in one step.