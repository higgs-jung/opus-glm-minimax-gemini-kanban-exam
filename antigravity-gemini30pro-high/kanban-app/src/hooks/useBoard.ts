import { useState, useEffect, useCallback } from "react";
import type { BoardData, Id, ColumnData } from "../types";
import { v4 as uuidv4 } from "uuid";
import { arrayMove } from "@dnd-kit/sortable";

const STORAGE_KEY = "kanban-board-data";

const INITIAL_DATA: BoardData = {
  columns: [
    { id: "todo", title: "To Do", cardIds: [] },
    { id: "in-progress", title: "In Progress", cardIds: [] },
    { id: "done", title: "Done", cardIds: [] },
  ],
  cards: {},
};

export const useBoard = () => {
  const [board, setBoard] = useState<BoardData>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : INITIAL_DATA;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(board));
  }, [board]);

  const addColumn = useCallback(() => {
    const newColumn: ColumnData = {
      id: uuidv4(),
      title: "New Column",
      cardIds: [],
    };
    setBoard((prev) => ({
      ...prev,
      columns: [...prev.columns, newColumn],
    }));
  }, []);

  const updateColumn = useCallback((id: Id, title: string) => {
    setBoard((prev) => ({
      ...prev,
      columns: prev.columns.map((col) =>
        col.id === id ? { ...col, title } : col,
      ),
    }));
  }, []);

  const deleteColumn = useCallback((id: Id) => {
    setBoard((prev) => {
      const columnToDelete = prev.columns.find((c) => c.id === id);
      if (!columnToDelete) return prev;

      const newCards = { ...prev.cards };
      columnToDelete.cardIds.forEach((cardId) => {
        delete newCards[cardId];
      });

      return {
        columns: prev.columns.filter((col) => col.id !== id),
        cards: newCards,
      };
    });
  }, []);

  const addCard = useCallback((columnId: Id) => {
    const newCardId = uuidv4();
    const newCard = {
      id: newCardId,
      title: "New Task",
      description: "",
    };

    setBoard((prev) => {
      const column = prev.columns.find((c) => c.id === columnId);
      if (!column) return prev;

      return {
        ...prev,
        columns: prev.columns.map((col) =>
          col.id === columnId
            ? { ...col, cardIds: [...col.cardIds, newCardId] }
            : col,
        ),
        cards: {
          ...prev.cards,
          [newCardId]: newCard,
        },
      };
    });
  }, []);

  const updateCard = useCallback(
    (id: Id, updates: Partial<{ title: string; description: string }>) => {
      setBoard((prev) => ({
        ...prev,
        cards: {
          ...prev.cards,
          [id]: { ...prev.cards[id], ...updates },
        },
      }));
    },
    [],
  );

  const deleteCard = useCallback((id: Id) => {
    setBoard((prev) => {
      const newCards = { ...prev.cards };
      delete newCards[id];

      return {
        columns: prev.columns.map((col) => ({
          ...col,
          cardIds: col.cardIds.filter((cId) => cId !== id),
        })),
        cards: newCards,
      };
    });
  }, []);

  const resetBoard = useCallback(() => {
    setBoard(INITIAL_DATA);
  }, []);

  const moveColumn = useCallback((activeId: Id, overId: Id) => {
    setBoard((prev) => {
      const activeIndex = prev.columns.findIndex((col) => col.id === activeId);
      const overIndex = prev.columns.findIndex((col) => col.id === overId);

      if (activeIndex === overIndex) return prev;

      return {
        ...prev,
        columns: arrayMove(prev.columns, activeIndex, overIndex),
      };
    });
  }, []);

  const moveCard = useCallback((activeId: Id, overId: Id) => {
    setBoard((prev) => {
      const sourceColumn = prev.columns.find((col) =>
        col.cardIds.includes(activeId),
      );
      const destColumn = prev.columns.find((col) =>
        col.cardIds.includes(overId),
      );

      if (!sourceColumn || !destColumn) return prev;

      if (sourceColumn.id === destColumn.id) {
        const oldIndex = sourceColumn.cardIds.indexOf(activeId);
        const newIndex = sourceColumn.cardIds.indexOf(overId);

        if (oldIndex === newIndex) return prev;

        return {
          ...prev,
          columns: prev.columns.map((col) =>
            col.id === sourceColumn.id
              ? { ...col, cardIds: arrayMove(col.cardIds, oldIndex, newIndex) }
              : col,
          ),
        };
      }

      const sourceCardIds = [...sourceColumn.cardIds];
      const destCardIds = [...destColumn.cardIds];

      const oldIndex = sourceCardIds.indexOf(activeId);
      const newIndex = destCardIds.indexOf(overId);

      sourceCardIds.splice(oldIndex, 1);
      destCardIds.splice(newIndex, 0, activeId);

      return {
        ...prev,
        columns: prev.columns.map((col) => {
          if (col.id === sourceColumn.id)
            return { ...col, cardIds: sourceCardIds };
          if (col.id === destColumn.id) return { ...col, cardIds: destCardIds };
          return col;
        }),
      };
    });
  }, []);

  const transferCardToColumn = useCallback((cardId: Id, columnId: Id) => {
    setBoard((prev) => {
      const sourceColumn = prev.columns.find((col) =>
        col.cardIds.includes(cardId),
      );
      if (!sourceColumn) return prev;
      if (sourceColumn.id === columnId) return prev;

      const sourceCardIds = sourceColumn.cardIds.filter((id) => id !== cardId);
      const destColumn = prev.columns.find((col) => col.id === columnId);
      if (!destColumn) return prev;

      const destCardIds = [...destColumn.cardIds, cardId];

      return {
        ...prev,
        columns: prev.columns.map((col) => {
          if (col.id === sourceColumn.id)
            return { ...col, cardIds: sourceCardIds };
          if (col.id === destColumn.id) return { ...col, cardIds: destCardIds };
          return col;
        }),
      };
    });
  }, []);

  return {
    board,
    setBoard,
    addColumn,
    updateColumn,
    deleteColumn,
    addCard,
    updateCard,
    deleteCard,
    resetBoard,
    moveColumn,
    moveCard,
    transferCardToColumn,
  };
};
