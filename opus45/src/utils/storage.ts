import { BoardState } from "../types";

const STORAGE_KEY = "kanban-board-data";

export function saveBoardToStorage(state: BoardState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    console.error("Failed to save board to localStorage");
  }
}

export function loadBoardFromStorage(): BoardState | null {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      return JSON.parse(data) as BoardState;
    }
  } catch {
    console.error("Failed to load board from localStorage");
  }
  return null;
}

export function clearBoardStorage(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    console.error("Failed to clear board from localStorage");
  }
}
