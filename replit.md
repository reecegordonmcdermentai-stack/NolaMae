# Nola's Tracker

## Overview

Nola's Tracker is a mobile-first baby tracking utility application designed for quick, one-tap logging of feeding (bottle) and nappy change events. The app prioritizes speed and ease of use, featuring large touch targets optimized for one-handed operation while holding a baby. It uses a cheerful, family-friendly aesthetic with a pink-to-purple gradient background and color-coded entries (blue for bottles, amber for nappies).

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript, bundled via Vite
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state, React useState for local state
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Data Persistence**: Currently uses localStorage (`nolas-tracker-entries` key) for client-side storage

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (ESM modules)
- **Build Tool**: esbuild for server bundling, Vite for client
- **API Pattern**: RESTful routes prefixed with `/api`
- **Storage Interface**: Abstracted `IStorage` interface with in-memory implementation (`MemStorage`)

### Project Structure
```
client/           # React frontend application
  src/
    components/   # UI components (ActionButton, EntryCard, DateGroup, TodaySummary)
    components/ui/# shadcn/ui component library
    pages/        # Page components (Home, not-found)
    hooks/        # Custom React hooks
    lib/          # Utilities (queryClient, utils)
server/           # Express backend
  index.ts        # Server entry point
  routes.ts       # API route registration
  storage.ts      # Data storage abstraction
  static.ts       # Static file serving
  vite.ts         # Vite dev server integration
shared/           # Shared code between client and server
  schema.ts       # Drizzle ORM schema definitions
```

### Design System
- Touch-optimized with large button targets (h-20 to h-24)
- Color themes: Blue (bottles), Amber (nappies), Pink/Purple gradient (background)
- Typography: Inter/Nunito fonts, text-xl to text-2xl for buttons
- Mobile-first layout with max-w-md container

## External Dependencies

### Database
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema Location**: `shared/schema.ts`
- **Migration Tool**: Drizzle Kit (`drizzle-kit push`)
- **Connection**: Requires `DATABASE_URL` environment variable

### UI Libraries
- **Component Primitives**: Radix UI (dialogs, tooltips, dropdowns, etc.)
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **Carousel**: Embla Carousel

### Build & Development
- **Bundler**: Vite (client), esbuild (server)
- **Type Checking**: TypeScript with strict mode
- **CSS Processing**: PostCSS with Tailwind CSS and Autoprefixer

### Replit-Specific
- `@replit/vite-plugin-runtime-error-modal` for error display
- `@replit/vite-plugin-cartographer` and `@replit/vite-plugin-dev-banner` for development