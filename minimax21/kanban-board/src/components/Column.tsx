import React, { useState } from "react";
import { Droppable, Draggable } from "@hello-pangea/dnd";
import type { Column as ColumnType, Card } from "../types";
import { CardItem } from "./Card";

interface ColumnProps {
  column: ColumnType;
  cards: Card[];
  index: number;
  onAddCard: (columnId: string) => void;
  onEditCard: (card: Card) => void;
  onDeleteCard: (cardId: string) => void;
  onEditTitle: (columnId: string, newTitle: string) => void;
  onDeleteColumn: (columnId: string) => void;
}

export const Column: React.FC<ColumnProps> = ({
  column,
  cards,
  index,
  onAddCard,
  onEditCard,
  onDeleteCard,
  onEditTitle,
  onDeleteColumn,
}) => {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [titleInput, setTitleInput] = useState(column.title);

  const handleTitleSubmit = () => {
    const trimmed = titleInput.trim();
    if (trimmed && trimmed !== column.title) {
      onEditTitle(column.id, trimmed);
    }
    setTitleInput(column.title);
    setIsEditingTitle(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleTitleSubmit();
    } else if (e.key === "Escape") {
      setTitleInput(column.title);
      setIsEditingTitle(false);
    }
  };

  return (
    <Draggable draggableId={column.id} index={index}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          className="w-72 flex-shrink-0 bg-gray-100 rounded-xl flex flex-col max-h-full"
        >
          <div
            {...provided.dragHandleProps}
            className="p-3 flex items-center justify-between"
          >
            {isEditingTitle ? (
              <input
                type="text"
                value={titleInput}
                onChange={(e) => setTitleInput(e.target.value)}
                onBlur={handleTitleSubmit}
                onKeyDown={handleKeyDown}
                className="flex-1 px-2 py-1 text-sm font-semibold border border-blue-500 rounded focus:outline-none"
                autoFocus
              />
            ) : (
              <div
                onClick={() => setIsEditingTitle(true)}
                className="flex-1 font-semibold text-gray-700 cursor-pointer hover:text-gray-900 truncate"
              >
                {column.title}
                <span className="ml-2 text-gray-400 text-sm font-normal">
                  {cards.length}
                </span>
              </div>
            )}
            <div className="flex items-center gap-1 ml-2">
              <button
                onClick={() => onDeleteColumn(column.id)}
                className="p-1 text-gray-400 hover:text-red-500 rounded transition-colors"
                title="컬럼 삭제"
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
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>

          <Droppable droppableId={column.id} type="card">
            {(provided, snapshot) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className={`flex-1 overflow-y-auto px-2 pb-2 min-h-[100px] transition-colors ${
                  snapshot.isDraggingOver ? "bg-blue-50/50" : ""
                }`}
              >
                {cards.map((card, index) => (
                  <CardItem
                    key={card.id}
                    card={card}
                    index={index}
                    onEdit={onEditCard}
                    onDelete={onDeleteCard}
                  />
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>

          <div className="p-2">
            <button
              onClick={() => onAddCard(column.id)}
              className="w-full py-2 flex items-center justify-center gap-2 text-gray-600 hover:text-gray-800 hover:bg-gray-200 rounded-lg transition-colors"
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
              카드 추가
            </button>
          </div>
        </div>
      )}
    </Draggable>
  );
};
