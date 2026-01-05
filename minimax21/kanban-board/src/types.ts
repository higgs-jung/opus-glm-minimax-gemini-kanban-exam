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

export interface BoardData {
  cards: Record<string, Card>;
  columns: Record<string, Column>;
  columnOrder: string[];
}

export const INITIAL_DATA: BoardData = {
  cards: {},
  columns: {
    "column-1": {
      id: "column-1",
      title: "To Do",
      cardIds: [],
    },
    "column-2": {
      id: "column-2",
      title: "In Progress",
      cardIds: [],
    },
    "column-3": {
      id: "column-3",
      title: "Done",
      cardIds: [],
    },
  },
  columnOrder: ["column-1", "column-2", "column-3"],
};

export const generateId = (): string => {
  return Math.random().toString(36).substring(2, 15);
};
