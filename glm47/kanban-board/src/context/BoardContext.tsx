import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { BoardData, Column, Card } from "../types";

const STORAGE_KEY = "kanban-board-data";

interface BoardContextType {
  boardData: BoardData;
  addColumn: (title: string) => void;
  updateColumnTitle: (columnId: string, title: string) => void;
  deleteColumn: (columnId: string) => void;
  addCard: (columnId: string, title: string, description: string) => void;
  updateCard: (cardId: string, title: string, description: string) => void;
  deleteCard: (columnId: string, cardId: string) => void;
  moveCard: (
    cardId: string,
    fromColumnId: string,
    toColumnId: string,
    newIndex: number,
  ) => void;
  resetBoard: () => void;
}

const BoardContext = createContext<BoardContextType | undefined>(undefined);

const generateId = () => Math.random().toString(36).substr(2, 9);

const createInitialData = (): BoardData => ({
  columns: [
    { id: generateId(), title: "To Do", cardIds: [] },
    { id: generateId(), title: "In Progress", cardIds: [] },
    { id: generateId(), title: "Done", cardIds: [] },
  ],
  cards: {},
});

const loadFromStorage = (): BoardData => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error("Failed to load from storage:", error);
  }
  return createInitialData();
};

const saveToStorage = (data: BoardData) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Failed to save to storage:", error);
  }
};

export const BoardProvider = ({ children }: { children: ReactNode }) => {
  const [boardData, setBoardData] = useState<BoardData>(loadFromStorage);

  const updateBoardData = (newData: BoardData) => {
    setBoardData(newData);
    saveToStorage(newData);
  };

  const addColumn = (title: string) => {
    const newColumn: Column = {
      id: generateId(),
      title,
      cardIds: [],
    };
    updateBoardData({
      ...boardData,
      columns: [...boardData.columns, newColumn],
    });
  };

  const updateColumnTitle = (columnId: string, title: string) => {
    updateBoardData({
      ...boardData,
      columns: boardData.columns.map((col) =>
        col.id === columnId ? { ...col, title } : col,
      ),
    });
  };

  const deleteColumn = (columnId: string) => {
    const column = boardData.columns.find((col) => col.id === columnId);
    if (!column) return;

    const remainingCards = { ...boardData.cards };
    column.cardIds.forEach((cardId) => {
      delete remainingCards[cardId];
    });

    updateBoardData({
      columns: boardData.columns.filter((col) => col.id !== columnId),
      cards: remainingCards,
    });
  };

  const addCard = (columnId: string, title: string, description: string) => {
    const newCard: Card = {
      id: generateId(),
      title,
      description,
    };

    updateBoardData({
      cards: {
        ...boardData.cards,
        [newCard.id]: newCard,
      },
      columns: boardData.columns.map((col) =>
        col.id === columnId
          ? { ...col, cardIds: [...col.cardIds, newCard.id] }
          : col,
      ),
    });
  };

  const updateCard = (cardId: string, title: string, description: string) => {
    updateBoardData({
      ...boardData,
      cards: {
        ...boardData.cards,
        [cardId]: { ...boardData.cards[cardId], title, description },
      },
    });
  };

  const deleteCard = (columnId: string, cardId: string) => {
    const remainingCards = { ...boardData.cards };
    delete remainingCards[cardId];

    updateBoardData({
      cards: remainingCards,
      columns: boardData.columns.map((col) =>
        col.id === columnId
          ? { ...col, cardIds: col.cardIds.filter((id) => id !== cardId) }
          : col,
      ),
    });
  };

  const moveCard = (
    cardId: string,
    fromColumnId: string,
    toColumnId: string,
    newIndex: number,
  ) => {
    if (fromColumnId === toColumnId) {
      const column = boardData.columns.find((col) => col.id === fromColumnId);
      if (!column) return;

      const newCardIds = [...column.cardIds];
      const oldIndex = newCardIds.indexOf(cardId);
      newCardIds.splice(oldIndex, 1);
      newCardIds.splice(newIndex, 0, cardId);

      updateBoardData({
        ...boardData,
        columns: boardData.columns.map((col) =>
          col.id === fromColumnId ? { ...col, cardIds: newCardIds } : col,
        ),
      });
    } else {
      const fromColumn = boardData.columns.find(
        (col) => col.id === fromColumnId,
      );
      const toColumn = boardData.columns.find((col) => col.id === toColumnId);
      if (!fromColumn || !toColumn) return;

      const newFromCardIds = fromColumn.cardIds.filter((id) => id !== cardId);
      const newToCardIds = [...toColumn.cardIds];
      newToCardIds.splice(newIndex, 0, cardId);

      updateBoardData({
        ...boardData,
        columns: boardData.columns.map((col) => {
          if (col.id === fromColumnId)
            return { ...col, cardIds: newFromCardIds };
          if (col.id === toColumnId) return { ...col, cardIds: newToCardIds };
          return col;
        }),
      });
    }
  };

  const resetBoard = () => {
    updateBoardData(createInitialData());
  };

  return (
    <BoardContext.Provider
      value={{
        boardData,
        addColumn,
        updateColumnTitle,
        deleteColumn,
        addCard,
        updateCard,
        deleteCard,
        moveCard,
        resetBoard,
      }}
    >
      {children}
    </BoardContext.Provider>
  );
};

export const useBoard = () => {
  const context = useContext(BoardContext);
  if (!context) {
    throw new Error("useBoard must be used within BoardProvider");
  }
  return context;
};
