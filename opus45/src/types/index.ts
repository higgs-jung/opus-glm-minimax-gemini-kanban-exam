export interface Card {
  id: string;
  title: string;
  description: string;
}

export interface Column {
  id: string;
  title: string;
  cardIds: string[];
}

export interface BoardState {
  columns: Column[];
  cards: Record<string, Card>;
}

export type BoardAction =
  | { type: "ADD_COLUMN"; title: string }
  | { type: "UPDATE_COLUMN"; columnId: string; title: string }
  | { type: "DELETE_COLUMN"; columnId: string }
  | { type: "ADD_CARD"; columnId: string; title: string; description: string }
  | { type: "UPDATE_CARD"; cardId: string; title: string; description: string }
  | { type: "DELETE_CARD"; cardId: string; columnId: string }
  | {
      type: "MOVE_CARD";
      cardId: string;
      fromColumnId: string;
      toColumnId: string;
      newIndex: number;
    }
  | { type: "REORDER_CARDS"; columnId: string; cardIds: string[] }
  | { type: "MOVE_COLUMN"; fromIndex: number; toIndex: number }
  | { type: "RESET_BOARD" }
  | { type: "LOAD_BOARD"; state: BoardState };
