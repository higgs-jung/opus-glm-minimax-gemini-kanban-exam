# Kanban Board (Trello Clone)

A modern, fully-functional Kanban board application built with React, TypeScript, and Tailwind CSS. This application implements drag-and-drop functionality for managing tasks across customizable columns, with persistent data storage using LocalStorage.

## Features

- Column Management
  - Add, rename, and delete columns
  - Default columns: "To Do", "In Progress", "Done"
- Card Management
  - Add, edit, and delete cards within columns
  - Cards support title and optional description
- Drag and Drop
  - Drag cards between columns
  - Reorder cards within the same column
  - Visual feedback during drag operations (transparency, hover effects)
- Data Persistence
  - Automatic save to LocalStorage
  - Data restoration on page refresh
  - Board reset functionality

## Tech Stack

- **Framework**: React 18 with Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Drag & Drop**: @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities
- **State Management**: React Context API

## Installation

1. Navigate to the project directory:

```bash
cd kanban-board
```

2. Install dependencies:

```bash
npm install
```

## Running the Application

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Building for Production

Create an optimized production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

```
kanban-board/
├── src/
│   ├── components/
│   │   ├── Board.tsx       # Main board component with drag-drop context
│   │   ├── Column.tsx      # Column component with drop zone
│   │   └── Card.tsx        # Card component with drag handle
│   ├── context/
│   │   └── BoardContext.tsx # Global state management
│   ├── types.ts            # TypeScript type definitions
│   ├── App.tsx             # Root component
│   ├── main.tsx            # Application entry point
│   └── index.css           # Tailwind directives
├── public/                 # Static assets
├── package.json            # Dependencies and scripts
├── tailwind.config.js      # Tailwind configuration
└── tsconfig.json           # TypeScript configuration
```

## Implementation Details

### State Management

Uses React Context API for global state management with the following structure:

```typescript
interface BoardData {
  columns: Column[]; // Array of columns with card IDs
  cards: Record<string, Card>; // Cards mapped by ID
}
```

### Drag and Drop

Implemented using @dnd-kit library:

- **DndContext**: Manages global drag events
- **SortableContext**: Handles card reordering within columns
- **useSortable**: Provides drag functionality for cards
- **useDroppable**: Defines drop zones (columns)

The closestCorners collision detection ensures smooth drag-drop behavior.

### Data Persistence

- All state changes automatically saved to LocalStorage
- Data restored on application startup
- Reset button clears LocalStorage and returns to default state

### Design Decisions

1. **Separation of Concerns**
   - Components focus on UI rendering
   - Context handles business logic and state
   - Types define data contracts

2. **Immutability**
   - All state updates create new objects/arrays
   - Prevents unintended mutations

3. **User Experience**
   - Inline editing for column titles
   - Modal-style editing for cards
   - Confirmation dialogs for destructive actions
   - Visual feedback for all interactions

## Assumptions Made

- Touch device support not required (desktop-first approach)
- No real-time collaboration features needed
- Single user scenario (no authentication)
- Minimum screen width: 1024px

## Future Improvements

If time permitted, the following enhancements could be added:

- Column reordering via drag and drop
- Keyboard accessibility improvements
- Card color coding or labels
- Card due dates
- Search and filter functionality
- Export/Import board data
- Dark mode support
- Mobile-responsive design
- Card comments/attachments

## Checklist

- [x] Column add/rename/delete functionality
- [x] Card add/edit/delete functionality
- [x] Drag cards between columns
- [x] Reorder cards within columns
- [x] Drop cards in empty columns
- [x] Data persistence across refreshes
- [x] Visual feedback during drag operations
- [x] Error-free operation

## License

MIT
