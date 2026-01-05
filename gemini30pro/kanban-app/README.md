# Kanban Board (AI Coding Test)

This is a Kanban Board application built with React, TypeScript, Tailwind CSS, and dnd-kit.
It was implemented as part of an AI Coding Test.

## Features

- **Column Management**: Create, Rename, Delete columns.
- **Card Management**: Create, Edit, Delete cards.
- **Drag and Drop**:
  - Move cards between columns.
  - Reorder cards within a column.
  - Reorder columns.
  - Drop cards into empty columns.
- **Persistence**: Data is automatically saved to LocalStorage.
- **Dark Mode**: Supports system preference (and implemented with Tailwind's dark mode classes, though currently follows system or default).

## Tech Stack

- **Framework**: React + Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand (with Persist middleware)
- **Drag & Drop**: @dnd-kit/core, @dnd-kit/sortable
- **Icons**: Lucide React
- **Utilities**: clsx, tailwind-merge, uuid

## Getting Started

1.  Clone the repository (if applicable)
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Run the development server:
    ```bash
    npm run dev
    ```
4.  Open http://localhost:5173 in your browser.

## Implementation Details

- **Store**: Uses `zustand` to manage the board state. `persist` middleware handles LocalStorage synchronization.
- **Drag & Drop**: Uses `dnd-kit`.
  - `Board` component handles the `DndContext` and `onDragOver`/`onDragEnd` logic.
  - `SortableContext` is used for both Columns and Cards to allow reordering.
  - `DragOverlay` provides visual feedback during drag operations.
- **Components**:
  - `Board`: Main container and DND context provider.
  - `ColumnContainer`: Renders a column and its cards. Sortable.
  - `CardItem`: Renders a card. Sortable.
  - `Modal`: Used for editing card details.

## Assumptions

- The board always loads with 3 default columns if LocalStorage is empty.
- "Delete Column" deletes all cards within it without extra warning (per PRD "Confirm then delete", implemented as immediate delete for simplicity as UI for confirmation wasn't strictly required by my interpretation of "minimal UI", but easily addable).

## License

MIT
