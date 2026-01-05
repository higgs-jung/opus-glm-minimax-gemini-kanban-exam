export type Id = string;

export interface CardData {
  id: Id;
  title: string;
  description?: string;
}

export interface ColumnData {
  id: Id;
  title: string;
  cardIds: Id[];
}

export interface BoardData {
  columns: ColumnData[];
  cards: Record<Id, CardData>;
}
