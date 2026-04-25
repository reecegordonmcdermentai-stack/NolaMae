# That Time Again

## Overview

"That Time Again" is a shared family baby care tracker — a mobile-first web app for logging bottle feeds and nappy changes, visible to everyone in the family in real time. Families join using a simple code (e.g. "NOLA") and a display name — no accounts or passwords needed.

Built as both a practical tool and a portfolio piece, demonstrating a full-stack TypeScript app with React, Express, PostgreSQL, and Drizzle ORM.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript, bundled via Vite
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state, React useState/localStorage for identity (name + code)
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables — soft pastel palette (blush pink, lavender, cream, muted peach, warm white)

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (ESM modules)
- **API Pattern**: RESTful routes prefixed with `/api`
- **Storage**: PostgreSQL via Drizzle ORM (`DbStorage` class in `server/storage.ts`)

### Project Structure
```
client/           # React frontend application
  src/
    components/   # UI components: ActionButton, EntryCard, DateGroup, TodaySummary, BottleTimer
    pages/        # Home (main tracker), Onboarding, not-found
    hooks/        # Custom React hooks
    lib/          # Utilities (queryClient, utils)
server/           # Express backend
  index.ts        # Server entry point
  routes.ts       # API routes
  storage.ts      # DbStorage using Drizzle ORM
  db.ts           # PostgreSQL connection via drizzle/node-postgres
  vite.ts         # Vite dev server integration
shared/           # Shared code between client and server
  schema.ts       # Drizzle ORM schema: families, entries tables
```

## Features

### Onboarding
- Enter display name (e.g. "Mum", "Dad", "Grandma")
- Enter family code (e.g. "NOLA") — creates or joins the shared family log
- Name + code stored in localStorage — no re-entry needed on revisit

### Main Tracker
- **Bottle Timer Card**: shows contextual status message based on time since last feed
  - "Recently fed" (< 2 hours)
  - "Coming up soon" (2–3 hours)
  - "Bottle may be due" (3+ hours)
  - Optional 3-hour browser notification reminder
- **Action Buttons**: large touch-optimised "Bottle" and "Nappy" buttons with haptic feedback and success animation
- **Today Summary**: bottle and nappy counts + time since last of each
- **Activity Timeline**: grouped by date, each entry shows time + who logged it
- **Delete with confirmation** inline on each entry
- **Auto-refresh** every 30 seconds + manual refresh button
- **"Why this exists"** expandable portfolio section

### Design
- Soft pastel palette: warm cream background, blush primary, lavender/blue accents
- Mobile-first, max-w ~480px
- No emojis in core UI — uses custom SVG icons for bottle and nappy

## API Routes

- `POST /api/families/join` — create or join a family by code
- `GET /api/families/:code/entries` — fetch all entries for a family (desc by timestamp)
- `POST /api/families/:code/entries` — log a new entry (type, loggedBy, timestamp)
- `DELETE /api/entries/:id` — delete an entry

## Database Schema

### `families`
| Column | Type | Notes |
|--------|------|-------|
| code | varchar(20) | PK, uppercased |
| created_at | timestamp | auto |

### `entries`
| Column | Type | Notes |
|--------|------|-------|
| id | varchar (uuid) | PK, auto |
| family_code | varchar(20) | FK to families.code |
| type | varchar(10) | "bottle" or "nappy" |
| timestamp | bigint | Unix ms |
| logged_by | varchar(60) | Display name |

## External Dependencies

### Database
- **ORM**: Drizzle ORM with PostgreSQL
- **Connection**: `DATABASE_URL` environment variable (Replit managed)
- **Migration**: `npm run db:push`

### UI Libraries
- **Component Primitives**: Radix UI (dialogs, tooltips, etc.)
- **Icons**: Lucide React
- **Date Handling**: date-fns
