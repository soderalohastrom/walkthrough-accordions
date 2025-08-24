# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React 18 + TypeScript + Vite application that creates an interactive story collection platform using expandable accordions. The app combines walkthrough-style navigation with "peek-a-boo" content display where users can create, edit, and manage story collections with multiple sections.

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite with vite-tsconfig-paths plugin
- **UI Framework**: shadcn/ui components with Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables theming
- **Routing**: React Router for client-side navigation
- **Storage**: Dual-provider system (LocalStorage for dev, SQLite for production)

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Clean and restart (clears Vite cache)
npm run clean
```

## Project Architecture

### Core Application Structure

The app follows a provider-wrapper pattern with React Router:

```text
App (BrowserRouter) 
├── StorageProvider (data layer)
└── AppContent (routing and state)
    ├── NavigationSidebar (persistent navigation)
    └── Routes
        ├── "/" → StoryManager (CRUD operations)
        └── "/story/:id" → StoryViewWrapper → StoryView
```

### Key Architectural Patterns

**Storage Abstraction**: Dual storage providers selected via environment variable `VITE_STORAGE_API_URL`:

- LocalStorageProvider (development/fallback)
- SQLiteProvider (production with API backend)

**Component Communication**:

- StorageContext provides centralized data management
- Components receive onUpdate callbacks for state mutations
- React Router handles navigation state

**Path Aliases**: Uses `@/` prefix mapped to `src/` via tsconfig and vite-tsconfig-paths

### Data Flow

1. **StorageContext** initializes appropriate provider and loads stories
2. **NavigationSidebar** displays story list and handles selection
3. **StoryManager** handles CRUD operations for stories
4. **StoryView** renders story with accordion sections and edit mode
5. **AccordionSection** handles individual section state and peek effects

## Key Components

### StorageContext (`src/services/storage/StorageContext.tsx`)

Central data management with provider pattern. Automatically selects LocalStorageProvider or SQLiteProvider based on `VITE_STORAGE_API_URL` environment variable.

### StoryView (`src/components/StoryView.tsx`)

Main story display component with:

- Edit mode toggle
- Dynamic section management
- Scroll-based peek effects for accordion preview
- Real-time content updates

### Story Data Model (`src/types/Story.ts`)

```typescript
interface Story {
  id: string;
  title: string;
  lastUpdated: Date;
  sections: StorySection[];
}

interface StorySection {
  id: string;
  title: string;
  content: string;
  contentType: 'text' | 'image' | 'youtube' | 'webpage';
  anchorName?: string;
}
```

## Development Patterns

### Adding New Components

- Use shadcn/ui components from `src/components/ui/`
- Import with `@/` alias: `import { Button } from '@/components/ui/button'`
- TypeScript interfaces in `src/types/`

### Styling Conventions

- Tailwind classes with shadcn/ui design tokens
- CSS variables for theming in `src/index.css`
- Component-specific styles use CSS modules pattern

### State Management

- Use StorageContext for data operations
- Local component state for UI interactions
- React Router for navigation state

## Storage Environment Configuration

Set `VITE_STORAGE_API_URL` to switch storage providers:

- Undefined/empty: Uses LocalStorageProvider (development)
- URL provided: Uses SQLiteProvider with API backend (production)

## shadcn/ui Integration

This project uses shadcn/ui with:

- Configuration in `components.json`
- Base color: slate
- CSS variables enabled
- Components in `src/components/ui/`
- Utilities in `src/lib/utils.ts`

## Build Configuration

- Vite config uses `vite-tsconfig-paths` for path resolution
- TypeScript strict mode enabled
- ES2020 target with bundler module resolution
- Path aliases: `@/*` → `src/*`