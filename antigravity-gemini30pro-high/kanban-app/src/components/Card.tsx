import { useState } from "react";
import type { CardData, Id } from "../types";
import { Trash2 } from "lucide-react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface Props {
  card: CardData;
  onUpdate: (
    id: Id,
    updates: Partial<{ title: string; description: string }>,
  ) => void;
  onDelete: (id: Id) => void;
}

export const Card = ({ card, onUpdate, onDelete }: Props) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(card.title);

  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: card.id,
    data: {
      type: "Card",
      card,
    },
    disabled: isEditing,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.3 : 1,
  };

  const handleSave = () => {
    if (editTitle.trim()) {
      onUpdate(card.id, { title: editTitle });
    } else {
      setEditTitle(card.title);
    }
    setIsEditing(false);
  };

  if (isDragging) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="bg-gray-800 p-3 rounded-md shadow-sm mb-2 border-2 border-blue-500 h-[50px] opacity-30"
      />
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="bg-gray-800 p-3 rounded-md shadow-sm mb-2 group relative border border-gray-700 hover:border-blue-500 transition-colors touch-none"
    >
      {isEditing ? (
        <textarea
          autoFocus
          className="w-full bg-gray-700 text-white p-2 rounded border border-blue-500 outline-none resize-none"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          onBlur={handleSave}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSave();
            }
            if (e.key === "Escape") {
              setEditTitle(card.title);
              setIsEditing(false);
            }
          }}
          rows={2}
        />
      ) : (
        <div
          onClick={() => setIsEditing(true)}
          className="cursor-pointer min-h-[1.5rem] break-words whitespace-pre-wrap pr-6"
        >
          {card.title}
        </div>
      )}

      {!isEditing && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(card.id);
          }}
          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition-opacity p-1 rounded hover:bg-gray-700 cursor-pointer"
        >
          <Trash2 size={14} />
        </button>
      )}
    </div>
  );
};
