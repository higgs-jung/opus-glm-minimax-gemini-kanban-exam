import { useReducer, useEffect, useCallback } from "react";
import { BoardState, BoardAction } from "../types";
import {
  saveBoardToStorage,
  loadBoardFromStorage,
  clearBoardStorage,
} from "../utils/storage";
import { generateId } from "../utils/id";

const DEFAULT_BOARD_STATE: BoardState = {
  columns: [
    { id: "col-1", title: "To Do", cardIds: [] },
    { id: "col-2", title: "In Progress", cardIds: [] },
    { id: "col-3", title: "Done", cardIds: [] },
  ],
  cards: {},
};

function boardReducer(state: BoardState, action: BoardAction): BoardState {
  switch (action.type) {
    case "ADD_COLUMN": {
      const newColumn = {
        id: generateId(),
        title: action.title,
        cardIds: [],
      };
      return {
        ...state,
        columns: [...state.columns, newColumn],
      };
    }

    case "UPDATE_COLUMN": {
      return {
        ...state,
        columns: state.columns.map((col) =>
          col.id === action.columnId ? { ...col, title: action.title } : col,
        ),
      };
    }

    case "DELETE_COLUMN": {
      const column = state.columns.find((col) => col.id === action.columnId);
      if (!column) return state;

      const newCards = { ...state.cards };
      column.cardIds.forEach((cardId) => {
        delete newCards[cardId];
      });

      return {
        columns: state.columns.filter((col) => col.id !== action.columnId),
        cards: newCards,
      };
    }

    case "ADD_CARD": {
      const cardId = generateId();
      const newCard = {
        id: cardId,
        title: action.title,
        description: action.description,
      };

      return {
        ...state,
        columns: state.columns.map((col) =>
          col.id === action.columnId
            ? { ...col, cardIds: [...col.cardIds, cardId] }
            : col,
        ),
        cards: { ...state.cards, [cardId]: newCard },
      };
    }

    case "UPDATE_CARD": {
      const existingCard = state.cards[action.cardId];
      if (!existingCard) return state;

      return {
        ...state,
        cards: {
          ...state.cards,
          [action.cardId]: {
            ...existingCard,
            title: action.title,
            description: action.description,
          },
        },
      };
    }

    case "DELETE_CARD": {
      const newCards = { ...state.cards };
      delete newCards[action.cardId];

      return {
        columns: state.columns.map((col) =>
          col.id === action.columnId
            ? {
                ...col,
                cardIds: col.cardIds.filter((id) => id !== action.cardId),
              }
            : col,
        ),
        cards: newCards,
      };
    }

    case "MOVE_CARD": {
      const { cardId, fromColumnId, toColumnId, newIndex } = action;

      if (fromColumnId === toColumnId) {
        return {
          ...state,
          columns: state.columns.map((col) => {
            if (col.id !== fromColumnId) return col;
            const cardIds = col.cardIds.filter((id) => id !== cardId);
            cardIds.splice(newIndex, 0, cardId);
            return { ...col, cardIds };
          }),
        };
      }

      return {
        ...state,
        columns: state.columns.map((col) => {
          if (col.id === fromColumnId) {
            return {
              ...col,
              cardIds: col.cardIds.filter((id) => id !== cardId),
            };
          }
          if (col.id === toColumnId) {
            const cardIds = [...col.cardIds];
            cardIds.splice(newIndex, 0, cardId);
            return { ...col, cardIds };
          }
          return col;
        }),
      };
    }

    case "REORDER_CARDS": {
      return {
        ...state,
        columns: state.columns.map((col) =>
          col.id === action.columnId
            ? { ...col, cardIds: action.cardIds }
            : col,
        ),
      };
    }

    case "MOVE_COLUMN": {
      const columns = [...state.columns];
      const [removed] = columns.splice(action.fromIndex, 1);
      columns.splice(action.toIndex, 0, removed);
      return { ...state, columns };
    }

    case "RESET_BOARD": {
      clearBoardStorage();
      return DEFAULT_BOARD_STATE;
    }

    case "LOAD_BOARD": {
      return action.state;
    }

    default:
      return state;
  }
}

export function useBoard() {
  const [state, dispatch] = useReducer(boardReducer, DEFAULT_BOARD_STATE);

  useEffect(() => {
    const savedState = loadBoardFromStorage();
    if (savedState) {
      dispatch({ type: "LOAD_BOARD", state: savedState });
    }
  }, []);

  useEffect(() => {
    saveBoardToStorage(state);
  }, [state]);

  const addColumn = useCallback((title: string) => {
    dispatch({ type: "ADD_COLUMN", title });
  }, []);

  const updateColumn = useCallback((columnId: string, title: string) => {
    dispatch({ type: "UPDATE_COLUMN", columnId, title });
  }, []);

  const deleteColumn = useCallback((columnId: string) => {
    dispatch({ type: "DELETE_COLUMN", columnId });
  }, []);

  const addCard = useCallback(
    (columnId: string, title: string, description: string = "") => {
      dispatch({ type: "ADD_CARD", columnId, title, description });
    },
    [],
  );

  const updateCard = useCallback(
    (cardId: string, title: string, description: string) => {
      dispatch({ type: "UPDATE_CARD", cardId, title, description });
    },
    [],
  );

  const deleteCard = useCallback((cardId: string, columnId: string) => {
    dispatch({ type: "DELETE_CARD", cardId, columnId });
  }, []);

  const moveCard = useCallback(
    (
      cardId: string,
      fromColumnId: string,
      toColumnId: string,
      newIndex: number,
    ) => {
      dispatch({
        type: "MOVE_CARD",
        cardId,
        fromColumnId,
        toColumnId,
        newIndex,
      });
    },
    [],
  );

  const reorderCards = useCallback((columnId: string, cardIds: string[]) => {
    dispatch({ type: "REORDER_CARDS", columnId, cardIds });
  }, []);

  const moveColumn = useCallback((fromIndex: number, toIndex: number) => {
    dispatch({ type: "MOVE_COLUMN", fromIndex, toIndex });
  }, []);

  const resetBoard = useCallback(() => {
    dispatch({ type: "RESET_BOARD" });
  }, []);

  return {
    state,
    addColumn,
    updateColumn,
    deleteColumn,
    addCard,
    updateCard,
    deleteCard,
    moveCard,
    reorderCards,
    moveColumn,
    resetBoard,
  };
}
