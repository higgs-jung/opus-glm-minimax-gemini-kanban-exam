import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Card } from "../types";
import { Trash2 } from "lucide-react";

interface CardItemProps {
  card: Card;
  onDelete: (id: string) => void;
  onClick: (card: Card) => void;
}

export const CardItem: React.FC<CardItemProps> = ({
  card,
  onDelete,
  onClick,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: card.id,
    data: {
      type: "Card",
      card,
    },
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
        className="mb-2 min-h-[80px] rounded-lg border-2 border-dashed border-blue-500 bg-blue-50/50 opacity-50 dark:bg-blue-900/20"
      />
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={() => onClick(card)}
      className="group relative mb-2 flex cursor-grab flex-col gap-2 rounded-lg border border-gray-200 bg-white p-3 shadow-sm transition-all hover:shadow-md dark:border-gray-700 dark:bg-gray-800 active:cursor-grabbing"
    >
      <div className="flex justify-between items-start gap-2">
        <span className="font-medium text-sm text-gray-900 dark:text-gray-100 break-words w-full">
          {card.title}
        </span>
        <button
          className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition-opacity p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 shrink-0"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(card.id);
          }}
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
      {card.description && (
        <p className="text-xs text-gray-500 line-clamp-3 dark:text-gray-400 break-words whitespace-pre-wrap">
          {card.description}
        </p>
      )}
    </div>
  );
};
