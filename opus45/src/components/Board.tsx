import { useState, useMemo } from "react";
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragEndEvent,
  DragOverEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  horizontalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useBoard } from "../hooks/useBoard";
import { Column } from "./Column";
import { Card } from "../types";

export function Board() {
  const {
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
  } = useBoard();

  const [isAddingColumn, setIsAddingColumn] = useState(false);
  const [newColumnTitle, setNewColumnTitle] = useState("");
  const [activeCard, setActiveCard] = useState<Card | null>(null);
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const columnIds = useMemo(
    () => state.columns.map((col) => col.id),
    [state.columns],
  );

  const findColumnByCardId = (cardId: string): string | null => {
    for (const column of state.columns) {
      if (column.cardIds.includes(cardId)) {
        return column.id;
      }
    }
    return null;
  };

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const activeId = active.id as string;

    if (state.cards[activeId]) {
      setActiveCard(state.cards[activeId]);
      setActiveColumnId(null);
    } else if (state.columns.find((col) => col.id === activeId)) {
      setActiveColumnId(activeId);
      setActiveCard(null);
    }
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over || !activeCard) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    const activeColumnId = findColumnByCardId(activeId);
    let overColumnId = findColumnByCardId(overId);

    if (!overColumnId) {
      if (overId.startsWith("droppable-")) {
        overColumnId = overId.replace("droppable-", "");
      } else if (state.columns.find((col) => col.id === overId)) {
        overColumnId = overId;
      }
    }

    if (!activeColumnId || !overColumnId || activeColumnId === overColumnId)
      return;

    const overColumn = state.columns.find((col) => col.id === overColumnId);
    if (!overColumn) return;

    const overIndex = overColumn.cardIds.indexOf(overId);
    const newIndex = overIndex >= 0 ? overIndex : overColumn.cardIds.length;

    moveCard(activeId, activeColumnId, overColumnId, newIndex);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) {
      setActiveCard(null);
      setActiveColumnId(null);
      return;
    }

    const activeId = active.id as string;
    const overId = over.id as string;

    if (activeColumnId) {
      const oldIndex = state.columns.findIndex((col) => col.id === activeId);
      const newIndex = state.columns.findIndex((col) => col.id === overId);

      if (oldIndex !== -1 && newIndex !== -1 && oldIndex !== newIndex) {
        moveColumn(oldIndex, newIndex);
      }
    } else if (activeCard) {
      const activeColumnId = findColumnByCardId(activeId);
      let overColumnId = findColumnByCardId(overId);

      if (!overColumnId) {
        if (overId.startsWith("droppable-")) {
          overColumnId = overId.replace("droppable-", "");
        } else if (state.columns.find((col) => col.id === overId)) {
          overColumnId = overId;
        }
      }

      if (activeColumnId && overColumnId && activeColumnId === overColumnId) {
        const column = state.columns.find((col) => col.id === activeColumnId);
        if (column) {
          const oldIndex = column.cardIds.indexOf(activeId);
          const newIndex = column.cardIds.indexOf(overId);

          if (oldIndex !== -1 && newIndex !== -1 && oldIndex !== newIndex) {
            const newCardIds = arrayMove(column.cardIds, oldIndex, newIndex);
            reorderCards(activeColumnId, newCardIds);
          }
        }
      }
    }

    setActiveCard(null);
    setActiveColumnId(null);
  };

  const handleAddColumn = () => {
    if (newColumnTitle.trim()) {
      addColumn(newColumnTitle.trim());
      setNewColumnTitle("");
      setIsAddingColumn(false);
    }
  };

  const handleAddColumnKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAddColumn();
    } else if (e.key === "Escape") {
      setNewColumnTitle("");
      setIsAddingColumn(false);
    }
  };

  const handleResetBoard = () => {
    if (
      window.confirm("보드를 초기화하시겠습니까? 모든 데이터가 삭제됩니다.")
    ) {
      resetBoard();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600">
      <header className="bg-white/10 backdrop-blur-sm border-b border-white/20 p-4">
        <div className="max-w-full mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white">칸반 보드</h1>
          <button
            onClick={handleResetBoard}
            className="px-4 py-2 bg-red-500/80 text-white text-sm font-medium rounded-lg hover:bg-red-600 transition-colors"
          >
            보드 초기화
          </button>
        </div>
      </header>

      <main className="p-6 overflow-x-auto">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          <div className="flex gap-4 items-start min-h-[calc(100vh-140px)]">
            <SortableContext
              items={columnIds}
              strategy={horizontalListSortingStrategy}
            >
              {state.columns.map((column) => (
                <Column
                  key={column.id}
                  column={column}
                  cards={column.cardIds
                    .map((id) => state.cards[id])
                    .filter(Boolean)}
                  onUpdateColumn={updateColumn}
                  onDeleteColumn={deleteColumn}
                  onAddCard={addCard}
                  onUpdateCard={updateCard}
                  onDeleteCard={deleteCard}
                />
              ))}
            </SortableContext>

            <div className="flex-shrink-0 w-72">
              {isAddingColumn ? (
                <div className="bg-gray-100 rounded-xl p-3 space-y-2">
                  <input
                    type="text"
                    value={newColumnTitle}
                    onChange={(e) => setNewColumnTitle(e.target.value)}
                    onKeyDown={handleAddColumnKeyDown}
                    placeholder="컬럼 제목을 입력하세요"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    autoFocus
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={handleAddColumn}
                      className="flex-1 px-3 py-2 bg-blue-500 text-white font-medium rounded-lg hover:bg-blue-600 transition-colors"
                    >
                      추가
                    </button>
                    <button
                      onClick={() => {
                        setNewColumnTitle("");
                        setIsAddingColumn(false);
                      }}
                      className="flex-1 px-3 py-2 bg-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-300 transition-colors"
                    >
                      취소
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setIsAddingColumn(true)}
                  className="w-full px-4 py-3 bg-white/20 hover:bg-white/30 text-white font-medium rounded-xl transition-colors flex items-center justify-center gap-2"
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
              )}
            </div>
          </div>

          <DragOverlay>
            {activeCard && (
              <div className="bg-white rounded-lg shadow-xl border border-gray-200 p-3 w-64 rotate-3 opacity-90">
                <h4 className="text-sm font-medium text-gray-900">
                  {activeCard.title}
                </h4>
                {activeCard.description && (
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                    {activeCard.description}
                  </p>
                )}
              </div>
            )}
          </DragOverlay>
        </DndContext>
      </main>
    </div>
  );
}
