import React, { useState, useEffect } from "react";
import { DragDropContext, Droppable } from "@hello-pangea/dnd";
import type { DropResult } from "@hello-pangea/dnd";
import { INITIAL_DATA, generateId } from "../types";
import type { BoardData, Card, Column } from "../types";
import { Column as ColumnComponent } from "./Column";
import { CardModal } from "./CardModal";

const STORAGE_KEY = "kanban-board-data";

export const Board: React.FC = () => {
  const [data, setData] = useState<BoardData>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_DATA;
      }
    }
    return INITIAL_DATA;
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);
  const [editingCard, setEditingCard] = useState<Card | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const onDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    const startColumn = data.columns[source.droppableId];
    const finishColumn = data.columns[destination.droppableId];

    if (startColumn === finishColumn) {
      const newCardIds = Array.from(startColumn.cardIds);
      newCardIds.splice(source.index, 1);
      newCardIds.splice(destination.index, 0, draggableId);

      const newColumn = {
        ...startColumn,
        cardIds: newCardIds,
      };

      setData((prev) => ({
        ...prev,
        columns: {
          ...prev.columns,
          [newColumn.id]: newColumn,
        },
      }));
    } else {
      const startCardIds = Array.from(startColumn.cardIds);
      startCardIds.splice(source.index, 1);
      const newStart = {
        ...startColumn,
        cardIds: startCardIds,
      };

      const finishCardIds = Array.from(finishColumn.cardIds);
      finishCardIds.splice(destination.index, 0, draggableId);
      const newFinish = {
        ...finishColumn,
        cardIds: finishCardIds,
      };

      setData((prev) => ({
        ...prev,
        columns: {
          ...prev.columns,
          [newStart.id]: newStart,
          [newFinish.id]: newFinish,
        },
      }));
    }
  };

  const addColumn = () => {
    const newColumnId = generateId();
    const newColumn: Column = {
      id: newColumnId,
      title: "새 컬럼",
      cardIds: [],
    };

    setData((prev) => ({
      ...prev,
      columns: {
        ...prev.columns,
        [newColumnId]: newColumn,
      },
      columnOrder: [...prev.columnOrder, newColumnId],
    }));
  };

  const editColumnTitle = (columnId: string, newTitle: string) => {
    setData((prev) => ({
      ...prev,
      columns: {
        ...prev.columns,
        [columnId]: {
          ...prev.columns[columnId],
          title: newTitle,
        },
      },
    }));
  };

  const deleteColumn = (columnId: string) => {
    setData((prev) => {
      const newColumnOrder = prev.columnOrder.filter((id) => id !== columnId);
      const newColumns = { ...prev.columns };
      delete newColumns[columnId];

      const newCards = { ...prev.cards };
      const column = prev.columns[columnId];
      column.cardIds.forEach((cardId) => {
        delete newCards[cardId];
      });

      return {
        ...prev,
        columns: newColumns,
        columnOrder: newColumnOrder,
        cards: newCards,
      };
    });
  };

  const openCreateCardModal = (columnId: string) => {
    setModalMode("create");
    setActiveColumnId(columnId);
    setEditingCard(null);
    setModalOpen(true);
  };

  const openEditCardModal = (card: Card) => {
    setModalMode("edit");
    setEditingCard(card);
    setModalOpen(true);
  };

  const saveCard = (title: string, description: string) => {
    if (modalMode === "create" && activeColumnId) {
      const newCardId = generateId();
      const newCard: Card = {
        id: newCardId,
        title,
        description,
      };

      setData((prev) => ({
        ...prev,
        cards: {
          ...prev.cards,
          [newCardId]: newCard,
        },
        columns: {
          ...prev.columns,
          [activeColumnId]: {
            ...prev.columns[activeColumnId],
            cardIds: [...prev.columns[activeColumnId].cardIds, newCardId],
          },
        },
      }));
    } else if (modalMode === "edit" && editingCard) {
      setData((prev) => ({
        ...prev,
        cards: {
          ...prev.cards,
          [editingCard.id]: {
            ...editingCard,
            title,
            description,
          },
        },
      }));
    }
  };

  const deleteCard = (cardId: string) => {
    setData((prev) => {
      const newCards = { ...prev.cards };
      delete newCards[cardId];

      const newColumns = { ...prev.columns };
      Object.keys(newColumns).forEach((columnId) => {
        newColumns[columnId] = {
          ...newColumns[columnId],
          cardIds: newColumns[columnId].cardIds.filter((id) => id !== cardId),
        };
      });

      return {
        ...prev,
        cards: newCards,
        columns: newColumns,
      };
    });
  };

  const resetBoard = () => {
    if (
      window.confirm("보드를 초기화하시겠습니까? 모든 데이터가 삭제됩니다.")
    ) {
      setData(INITIAL_DATA);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-blue-50 to-indigo-50">
      <header className="px-6 py-4 bg-white shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2"
              />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-gray-800">칸반 보드</h1>
        </div>
        <button
          onClick={resetBoard}
          className="px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors flex items-center gap-2"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
          보드 초기화
        </button>
      </header>

      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable
          droppableId="all-columns"
          direction="horizontal"
          type="column"
        >
          {(provided) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className="flex-1 overflow-x-auto overflow-y-hidden p-6"
            >
              <div className="flex gap-4 h-full items-start">
                {data.columnOrder.map((columnId, index) => {
                  const column = data.columns[columnId];
                  const cards = column.cardIds.map(
                    (cardId) => data.cards[cardId],
                  );

                  return (
                    <ColumnComponent
                      key={column.id}
                      column={column}
                      cards={cards}
                      index={index}
                      onAddCard={openCreateCardModal}
                      onEditCard={openEditCardModal}
                      onDeleteCard={deleteCard}
                      onEditTitle={editColumnTitle}
                      onDeleteColumn={deleteColumn}
                    />
                  );
                })}
                {provided.placeholder}

                <button
                  onClick={addColumn}
                  className="w-72 flex-shrink-0 h-12 border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center gap-2 text-gray-500 hover:border-blue-400 hover:text-blue-500 hover:bg-blue-50 transition-all"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                  컬럼 추가
                </button>
              </div>
            </div>
          )}
        </Droppable>
      </DragDropContext>

      <CardModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={saveCard}
        card={editingCard}
        mode={modalMode}
      />
    </div>
  );
};
