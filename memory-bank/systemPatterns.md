# System Patterns

## Architecture
- React SPA built with Vite
- Component-based architecture
- TypeScript for type safety
- shadcn/ui with Tailwind CSS for styling
- Radix UI primitives for accessible components

## Key Decisions
- Vite for fast development
- Modular architecture for storage providers
- Component-based content editing
- Progressive enhancement approach

## UI Patterns
- Card-based content containers
- Accordion pattern for content grouping
- Form components with intuitive validation
- Consistent icon usage from Radix/Lucide
- Visual feedback for user actions
- Interactive preview modes
- Progressive disclosure of features
- Consistent spacing and layout rules

## Component Structure
- Navigation (left sidebar)
- Content management (main area)
- Accordion sections (content display)
- Edit/preview modes

## State Management
- Local component state for UI
- Context for application state
- Storage providers for persistence
- Edit mode management

## Interaction Patterns
- Click to edit
- Confirm to save
- Preview while editing
- Peek on scroll

## Styling Approach
- Tailwind CSS for utility-first styling
- shadcn/ui for consistent component library
- Radix UI for accessible primitives
- CSS variables for theming
- Light/dark mode support
- Responsive design patterns
- Consistent spacing and typography

## Data Flow
- Top-down props
- Context for global state
- Event bubbling for updates
- Controlled components

## Error Handling
- User feedback
- Graceful degradation
- Recovery options
- Validation feedback