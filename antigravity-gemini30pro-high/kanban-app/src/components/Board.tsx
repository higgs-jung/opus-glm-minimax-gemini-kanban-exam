import { useBoard } from "../hooks/useBoard";
import { Column } from "./Column";
import { Plus, RotateCcw } from "lucide-react";
import {
  DndContext,
  DragOverlay,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
  defaultDropAnimationSideEffects,
} from "@dnd-kit/core";
import type {
  DragStartEvent,
  DragOverEvent,
  DragEndEvent,
  DropAnimation,
} from "@dnd-kit/core";
import {
  SortableContext,
  horizontalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useState, useMemo } from "react";
import { createPortal } from "react-dom";
import type { ColumnData, CardData } from "../types";
import { Card } from "./Card";

export const Board = () => {
  const {
    board,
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
  } = useBoard();

  const [activeColumn, setActiveColumn] = useState<ColumnData | null>(null);
  const [activeCard, setActiveCard] = useState<CardData | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 10,
      },
    }),
  );

  const columnIds = useMemo(
    () => board.columns.map((col) => col.id),
    [board.columns],
  );

  const onDragStart = (event: DragStartEvent) => {
    if (event.active.data.current?.type === "Column") {
      setActiveColumn(event.active.data.current.column);
      return;
    }

    if (event.active.data.current?.type === "Card") {
      setActiveCard(event.active.data.current.card);
      return;
    }
  };

  const onDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const isActiveCard = active.data.current?.type === "Card";
    const isOverCard = over.data.current?.type === "Card";
    const isOverColumn = over.data.current?.type === "Column";

    if (isActiveCard && isOverCard) {
      moveCard(activeId as string, overId as string);
    }

    if (isActiveCard && isOverColumn) {
      transferCardToColumn(activeId as string, overId as string);
    }
  };

  const onDragEnd = (event: DragEndEvent) => {
    setActiveColumn(null);
    setActiveCard(null);

    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    if (active.data.current?.type === "Column") {
      moveColumn(activeId as string, overId as string);
    }
  };

  const dropAnimation: DropAnimation = {
    sideEffects: defaultDropAnimationSideEffects({
      styles: {
        active: {
          opacity: "0.5",
        },
      },
    }),
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDragEnd={onDragEnd}
    >
      <div className="flex flex-col h-screen bg-black text-white overflow-hidden">
        <header className="p-4 border-b border-gray-800 flex justify-between items-center bg-gray-900 shadow-md z-10">
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Kanban Board
          </h1>
          <div className="flex gap-3">
            <button
              onClick={() => {
                if (
                  window.confirm(
                    "Reset board to default state? All data will be lost.",
                  )
                ) {
                  resetBoard();
                }
              }}
              className="flex items-center gap-2 px-3 py-1.5 bg-gray-800 hover:bg-gray-700 rounded text-sm text-gray-300 transition-colors border border-gray-700"
            >
              <RotateCcw size={16} /> Reset
            </button>
            <button
              onClick={addColumn}
              className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 rounded text-sm font-medium transition-colors shadow-sm"
            >
              <Plus size={16} /> Add Column
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-x-auto overflow-y-hidden p-6 bg-[#0d1117]">
          <SortableContext
            items={columnIds}
            strategy={horizontalListSortingStrategy}
          >
            <div className="flex h-full gap-6 items-start">
              {board.columns.map((col) => {
                const cards = col.cardIds
                  .map((id) => board.cards[id])
                  .filter(Boolean);
                return (
                  <Column
                    key={col.id}
                    column={col}
                    cards={cards}
                    onUpdateColumn={updateColumn}
                    onDeleteColumn={deleteColumn}
                    onAddCard={addCard}
                    onUpdateCard={updateCard}
                    onDeleteCard={deleteCard}
                  />
                );
              })}
            </div>
          </SortableContext>
        </main>

        {createPortal(
          <DragOverlay dropAnimation={dropAnimation}>
            {activeColumn && (
              <Column
                column={activeColumn}
                cards={activeColumn.cardIds
                  .map((id) => board.cards[id])
                  .filter(Boolean)}
                onUpdateColumn={() => {}}
                onDeleteColumn={() => {}}
                onAddCard={() => {}}
                onUpdateCard={() => {}}
                onDeleteCard={() => {}}
              />
            )}
            {activeCard && (
              <Card card={activeCard} onUpdate={() => {}} onDelete={() => {}} />
            )}
          </DragOverlay>,
          document.body,
        )}
      </div>
    </DndContext>
  );
};
