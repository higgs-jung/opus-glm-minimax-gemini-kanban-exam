import { create } from "zustand";
import { persist } from "zustand/middleware";
import { v4 as uuidv4 } from "uuid";
import { BoardState, Card, Column } from "./types";
import { arrayMove } from "@dnd-kit/sortable";

interface BoardActions {
  addColumn: (title: string) => void;
  updateColumn: (id: string, title: string) => void;
  deleteColumn: (id: string) => void;
  addCard: (columnId: string, title: string, description?: string) => void;
  updateCard: (id: string, title: string, description?: string) => void;
  deleteCard: (id: string) => void;
  setColumns: (columns: Column[]) => void;
  moveCard: (
    activeId: string,
    sourceColId: string,
    destColId: string,
    overId?: string,
  ) => void;
  resetBoard: () => void;
}

const defaultCols: Column[] = [
  { id: "todo", title: "To Do", cardIds: [] },
  { id: "in-progress", title: "In Progress", cardIds: [] },
  { id: "done", title: "Done", cardIds: [] },
];

export const useBoardStore = create<BoardState & BoardActions>()(
  persist(
    (set) => ({
      columns: defaultCols,
      cards: {},
      addColumn: (title) =>
        set((state) => ({
          columns: [...state.columns, { id: uuidv4(), title, cardIds: [] }],
        })),
      updateColumn: (id, title) =>
        set((state) => ({
          columns: state.columns.map((col) =>
            col.id === id ? { ...col, title } : col,
          ),
        })),
      deleteColumn: (id) =>
        set((state) => {
          const column = state.columns.find((c) => c.id === id);
          const cardIdsToRemove = column ? column.cardIds : [];
          const newCards = { ...state.cards };
          cardIdsToRemove.forEach((cId) => delete newCards[cId]);
          return {
            columns: state.columns.filter((c) => c.id !== id),
            cards: newCards,
          };
        }),
      addCard: (columnId, title, description) =>
        set((state) => {
          const newCardId = uuidv4();
          const newCard: Card = { id: newCardId, title, description };
          return {
            cards: { ...state.cards, [newCardId]: newCard },
            columns: state.columns.map((col) =>
              col.id === columnId
                ? { ...col, cardIds: [...col.cardIds, newCardId] }
                : col,
            ),
          };
        }),
      updateCard: (id, title, description) =>
        set((state) => ({
          cards: {
            ...state.cards,
            [id]: { ...state.cards[id], title, description },
          },
        })),
      deleteCard: (id) =>
        set((state) => {
          const newCards = { ...state.cards };
          delete newCards[id];
          return {
            cards: newCards,
            columns: state.columns.map((col) => ({
              ...col,
              cardIds: col.cardIds.filter((cId) => cId !== id),
            })),
          };
        }),
      setColumns: (columns) => set({ columns }),
      moveCard: (activeId, sourceColId, destColId, overId) =>
        set((state) => {
          const sourceCol = state.columns.find((c) => c.id === sourceColId);
          const destCol = state.columns.find((c) => c.id === destColId);

          if (!sourceCol || !destCol) return state;

          const sourceCardIds = [...sourceCol.cardIds];
          const destCardIds =
            sourceColId === destColId ? sourceCardIds : [...destCol.cardIds];

          const oldIndex = sourceCardIds.indexOf(activeId);
          let newIndex = overId
            ? destCardIds.indexOf(overId)
            : destCardIds.length;

          if (oldIndex === -1) return state;

          if (sourceColId === destColId) {
            if (oldIndex === newIndex) return state;
            const newCardIds = arrayMove(sourceCardIds, oldIndex, newIndex);
            return {
              columns: state.columns.map((col) =>
                col.id === sourceColId ? { ...col, cardIds: newCardIds } : col,
              ),
            };
          }

          sourceCardIds.splice(oldIndex, 1);

          if (newIndex === -1) newIndex = destCardIds.length;

          destCardIds.splice(newIndex, 0, activeId);

          return {
            columns: state.columns.map((col) => {
              if (col.id === sourceColId)
                return { ...col, cardIds: sourceCardIds };
              if (col.id === destColId) return { ...col, cardIds: destCardIds };
              return col;
            }),
          };
        }),
      resetBoard: () => set({ columns: defaultCols, cards: {} }),
    }),
    {
      name: "kanban-storage",
    },
  ),
);
