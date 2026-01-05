import { useState, useMemo } from "react";
import type { ColumnData, CardData, Id } from "../types";
import { Card } from "./Card";
import { Trash2, Plus } from "lucide-react";
import { SortableContext, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface Props {
  column: ColumnData;
  cards: CardData[];
  onUpdateColumn: (id: Id, title: string) => void;
  onDeleteColumn: (id: Id) => void;
  onAddCard: (columnId: Id) => void;
  onUpdateCard: (
    id: Id,
    updates: Partial<{ title: string; description: string }>,
  ) => void;
  onDeleteCard: (id: Id) => void;
}

export const Column = ({
  column,
  cards,
  onUpdateColumn,
  onDeleteColumn,
  onAddCard,
  onUpdateCard,
  onDeleteCard,
}: Props) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(column.title);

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
    disabled: isEditing,
  });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
  };

  const handleSaveTitle = () => {
    if (editTitle.trim()) {
      onUpdateColumn(column.id, editTitle);
    } else {
      setEditTitle(column.title);
    }
    setIsEditing(false);
  };

  if (isDragging) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="bg-gray-800 w-[280px] min-w-[280px] max-w-[280px] rounded-lg p-3 border-2 border-blue-500 opacity-40 h-[500px]"
      />
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-gray-900 w-[280px] min-w-[280px] max-w-[280px] rounded-lg p-3 flex flex-col max-h-full border border-gray-700 shadow-lg"
    >
      <div
        {...attributes}
        {...listeners}
        className="flex justify-between items-center mb-3 group cursor-grab active:cursor-grabbing"
      >
        <div className="flex-1 min-w-0 mr-2">
          {isEditing ? (
            <input
              autoFocus
              className="bg-gray-800 text-white px-2 py-1 rounded border border-blue-500 outline-none w-full font-bold text-sm"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onBlur={handleSaveTitle}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSaveTitle();
                if (e.key === "Escape") {
                  setEditTitle(column.title);
                  setIsEditing(false);
                }
              }}
            />
          ) : (
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm text-gray-200 px-2 py-1 rounded truncate select-none bg-gray-800 border border-gray-700">
                {cards.length}
              </span>
              <h2
                onClick={(e) => {
                  e.stopPropagation(); // Prevent drag start when clicking title to edit
                  setIsEditing(true);
                }}
                className="font-bold text-sm text-gray-200 cursor-pointer hover:bg-gray-800 px-2 py-1 rounded truncate select-none flex-1"
                title={column.title}
              >
                {column.title}
              </h2>
            </div>
          )}
        </div>
        {!isEditing && (
          <button
            onClick={(e) => {
              e.stopPropagation(); // Prevent drag
              if (window.confirm("Delete this column and all its cards?")) {
                onDeleteColumn(column.id);
              }
            }}
            className="text-gray-500 hover:text-red-500 p-1 rounded hover:bg-gray-800 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
          >
            <Trash2 size={16} />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto overflow-x-hidden min-h-[50px] space-y-2 p-1">
        <SortableContext items={cardIds}>
          {cards.map((card) => (
            <Card
              key={card.id}
              card={card}
              onUpdate={onUpdateCard}
              onDelete={onDeleteCard}
            />
          ))}
        </SortableContext>
      </div>

      <button
        onClick={() => onAddCard(column.id)}
        className="mt-3 flex items-center justify-center w-full py-2 bg-gray-800 hover:bg-gray-700 rounded-md text-gray-400 hover:text-gray-200 transition-colors border border-transparent hover:border-gray-600 text-sm font-medium"
      >
        <Plus size={16} className="mr-2" /> Add Card
      </button>
    </div>
  );
};
