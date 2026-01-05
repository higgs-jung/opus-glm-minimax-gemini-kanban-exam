import React, { useMemo, useState } from "react";
import {
  DndContext,
  DragOverlay,
  useSensor,
  useSensors,
  PointerSensor,
  DragStartEvent,
  DragEndEvent,
  DragOverEvent,
  closestCorners,
} from "@dnd-kit/core";
import { SortableContext, arrayMove } from "@dnd-kit/sortable";
import { Column, Card } from "../types";
import { ColumnContainer } from "./ColumnContainer";
import { CardItem } from "./CardItem";
import { useBoardStore } from "../store";
import { createPortal } from "react-dom";
import { Button } from "./ui/Button";
import { Plus } from "lucide-react";
import { Modal } from "./ui/Modal";
import { Input } from "./ui/Input";

export const Board: React.FC = () => {
  const {
    columns,
    cards,
    addColumn,
    updateColumn,
    deleteColumn,
    addCard,
    updateCard,
    deleteCard,
    setColumns,
    moveCard,
  } = useBoardStore();

  const [activeColumn, setActiveColumn] = useState<Column | null>(null);
  const [activeCard, setActiveCard] = useState<Card | null>(null);

  const [editingCard, setEditingCard] = useState<Card | null>(null);
  const [editingTitle, setEditingTitle] = useState("");
  const [editingDesc, setEditingDesc] = useState("");

  const columnIds = useMemo(() => columns.map((col) => col.id), [columns]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 3,
      },
    }),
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

  const onDragEnd = (event: DragEndEvent) => {
    setActiveColumn(null);
    setActiveCard(null);

    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const isActiveColumn = active.data.current?.type === "Column";
    if (isActiveColumn) {
      const activeIndex = columns.findIndex((col) => col.id === activeId);
      const overIndex = columns.findIndex((col) => col.id === overId);
      if (activeIndex !== overIndex) {
        setColumns(arrayMove(columns, activeIndex, overIndex));
      }
      return;
    }
  };

  const onDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const isActiveACard = active.data.current?.type === "Card";
    const isOverACard = over.data.current?.type === "Card";
    const isOverAColumn = over.data.current?.type === "Column";

    if (!isActiveACard) return;

    const sourceCol = columns.find((col) =>
      col.cardIds.includes(activeId as string),
    );
    if (!sourceCol) return;

    if (isActiveACard && isOverACard) {
      const destCol = columns.find((col) =>
        col.cardIds.includes(overId as string),
      );
      if (!destCol) return;

      moveCard(activeId as string, sourceCol.id, destCol.id, overId as string);
    }

    if (isActiveACard && isOverAColumn) {
      const destCol = columns.find((col) => col.id === overId);
      if (!destCol) return;

      if (sourceCol.id === destCol.id) return;

      moveCard(activeId as string, sourceCol.id, destCol.id, undefined);
    }
  };

  const handleAddColumn = () => {
    addColumn(`Column ${columns.length + 1}`);
  };

  const openEditModal = (card: Card) => {
    setEditingCard(card);
    setEditingTitle(card.title);
    setEditingDesc(card.description || "");
  };

  const closeEditModal = () => {
    setEditingCard(null);
  };

  const saveCard = () => {
    if (editingCard) {
      updateCard(editingCard.id, editingTitle, editingDesc);
      closeEditModal();
    }
  };

  return (
    <div className="m-auto flex h-screen w-full flex-col overflow-hidden px-4">
      <div className="flex items-center justify-between py-4">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
          Kanban Board
        </h1>
        <div className="flex gap-2">
          <Button
            onClick={() => useBoardStore.getState().resetBoard()}
            variant="secondary"
            size="sm"
          >
            Reset Board
          </Button>
          <Button onClick={handleAddColumn} className="gap-2">
            <Plus className="h-4 w-4" />
            Add Column
          </Button>
        </div>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
        onDragOver={onDragOver}
      >
        <div className="flex h-full flex-grow gap-4 overflow-x-auto overflow-y-hidden pb-4">
          <SortableContext items={columnIds}>
            {columns.map((col) => (
              <ColumnContainer
                key={col.id}
                column={col}
                cards={col.cardIds.map((id) => cards[id]).filter(Boolean)}
                onDeleteColumn={deleteColumn}
                onUpdateColumn={updateColumn}
                onAddCard={(colId) => addCard(colId, `New Task`, "")}
                onDeleteCard={deleteCard}
                onCardClick={openEditModal}
              />
            ))}
          </SortableContext>
        </div>

        {createPortal(
          <DragOverlay>
            {activeColumn && (
              <ColumnContainer
                column={activeColumn}
                cards={activeColumn.cardIds
                  .map((id) => cards[id])
                  .filter(Boolean)}
                onDeleteColumn={() => {}}
                onUpdateColumn={() => {}}
                onAddCard={() => {}}
                onDeleteCard={() => {}}
                onCardClick={() => {}}
              />
            )}
            {activeCard && (
              <CardItem
                card={activeCard}
                onDelete={() => {}}
                onClick={() => {}}
              />
            )}
          </DragOverlay>,
          document.body,
        )}
      </DndContext>

      <Modal isOpen={!!editingCard} onClose={closeEditModal} title="Edit Card">
        <div className="flex flex-col gap-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Title</label>
            <Input
              value={editingTitle}
              onChange={(e) => setEditingTitle(e.target.value)}
              placeholder="Card title"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">
              Description
            </label>
            <textarea
              className="flex min-h-[100px] w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-background placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:bg-gray-950 dark:placeholder:text-gray-400"
              value={editingDesc}
              onChange={(e) => setEditingDesc(e.target.value)}
              placeholder="Add a more detailed description..."
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={closeEditModal}>
              Cancel
            </Button>
            <Button onClick={saveCard}>Save Changes</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
