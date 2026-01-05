import React, { useMemo, useState } from "react";
import { SortableContext, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Column, Card } from "../types";
import { CardItem } from "./CardItem";
import { Button } from "./ui/Button";
import { Plus, Trash2 } from "lucide-react";
import { Input } from "./ui/Input";

interface ColumnContainerProps {
  column: Column;
  cards: Card[];
  onDeleteColumn: (id: string) => void;
  onUpdateColumn: (id: string, title: string) => void;
  onAddCard: (columnId: string) => void;
  onDeleteCard: (id: string) => void;
  onCardClick: (card: Card) => void;
}

export const ColumnContainer: React.FC<ColumnContainerProps> = ({
  column,
  cards,
  onDeleteColumn,
  onUpdateColumn,
  onAddCard,
  onDeleteCard,
  onCardClick,
}) => {
  const [editMode, setEditMode] = useState(false);
  const [title, setTitle] = useState(column.title);

  const cardIds = useMemo(() => cards.map((c) => c.id), [cards]);

  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: column.id,
    data: {
      type: "Column",
      column,
    },
    disabled: editMode,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  if (isDragging) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="flex h-[500px] min-w-[300px] max-w-[300px] flex-col rounded-xl border-2 border-dashed border-blue-500 bg-blue-50/50 opacity-50 dark:bg-blue-900/20"
      />
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex h-[500px] min-w-[300px] max-w-[300px] flex-col rounded-xl border border-gray-200 bg-gray-50/50 dark:border-gray-800 dark:bg-gray-900/50 shadow-sm"
    >
      <div
        {...attributes}
        {...listeners}
        className="group flex cursor-grab items-center justify-between border-b border-gray-200 p-4 font-medium dark:border-gray-800"
        onClick={() => setEditMode(true)}
      >
        <div className="flex w-full items-center gap-2">
          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gray-200 text-xs text-gray-700 dark:bg-gray-800 dark:text-gray-300">
            {cards.length}
          </div>
          {!editMode && (
            <span className="text-sm font-semibold text-gray-700 dark:text-gray-200 truncate">
              {column.title}
            </span>
          )}
          {editMode && (
            <Input
              autoFocus
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onBlur={() => {
                setEditMode(false);
                onUpdateColumn(column.id, title);
              }}
              onKeyDown={(e) => {
                if (e.key !== "Enter") return;
                setEditMode(false);
                onUpdateColumn(column.id, title);
              }}
              className="h-8 px-2 text-sm"
            />
          )}
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDeleteColumn(column.id);
          }}
          className="opacity-0 group-hover:opacity-100 rounded p-1 text-gray-400 hover:bg-gray-200 hover:text-red-500 dark:hover:bg-gray-800 transition-all shrink-0"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-2 overflow-y-auto overflow-x-hidden">
        <SortableContext items={cardIds}>
          {cards.map((card) => (
            <CardItem
              key={card.id}
              card={card}
              onDelete={onDeleteCard}
              onClick={onCardClick}
            />
          ))}
        </SortableContext>
      </div>

      <div className="p-3 border-t border-gray-200 dark:border-gray-800">
        <Button
          variant="ghost"
          className="w-full justify-start gap-2 text-gray-500 hover:text-gray-900 dark:hover:text-gray-200"
          onClick={() => onAddCard(column.id)}
        >
          <Plus className="h-4 w-4" />
          Add Card
        </Button>
      </div>
    </div>
  );
};
