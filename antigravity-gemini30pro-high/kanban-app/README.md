# Kanban Board (AI Coding Test)

This is a React-based Kanban Board application, implementing a Trello-like interface with drag-and-drop capabilities.

## Features

- **Column Management**: Create, update (title), and delete columns.
- **Card Management**: Create, update (title), and delete cards.
- **Drag and Drop**:
  - Reorder columns.
  - Reorder cards within a column.
  - Move cards between columns.
- **Persistence**: Data is automatically saved to `localStorage`.
- **Responsive UI**: Built with Tailwind CSS for a dark-themed, clean interface.

## Tech Stack

- **React 18**: UI Library
- **TypeScript**: Type safety
- **Vite**: Build tool
- **Tailwind CSS**: Styling
- **@dnd-kit**: Drag and Drop library (Core, Sortable, Utilities)
- **Lucide React**: Icons
- **UUID**: Unique ID generation

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the development server:

   ```bash
   npm run dev
   ```

3. Open your browser at `http://localhost:5173`

## Implementation Details

- **State Management**: Uses a custom `useBoard` hook that manages the board state (columns and cards) and syncs with `localStorage`. The state is normalized (flat cards map) for efficiency.
- **Drag and Drop**: Implemented using `@dnd-kit`.
  - `DndContext` handles the drag events.
  - `SortableContext` is used for both columns (horizontal) and cards (vertical).
  - `DragOverlay` provides smooth visual feedback during dragging.
  - Optimistic UI updates are applied during `onDragOver` for fluid card movement.

## Assumptions

- The board is designed for desktop/tablet use (horizontal layout).
- Cards have a title (required). Description support is in the data structure but currently only title is exposed in the UI for simplicity (MVP).
- Deleting a column deletes all cards within it.

## Project Structure

- `src/components`: UI components (Board, Column, Card).
- `src/hooks`: Custom hooks (useBoard).
- `src/types.ts`: TypeScript interfaces.
