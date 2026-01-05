import { useState } from "react";
import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import type { Column as ColumnType } from "../types";
import { Card } from "./Card";
import { useBoard } from "../context/BoardContext";

interface ColumnProps {
  column: ColumnType;
}

export const Column = ({ column }: ColumnProps) => {
  const { updateColumnTitle, deleteColumn, addCard, boardData } = useBoard();
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [editTitle, setEditTitle] = useState(column.title);
  const [showAddCard, setShowAddCard] = useState(false);
  const [newCardTitle, setNewCardTitle] = useState("");
  const [newCardDescription, setNewCardDescription] = useState("");

  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  const handleTitleSave = () => {
    if (editTitle.trim()) {
      updateColumnTitle(column.id, editTitle.trim());
      setIsEditingTitle(false);
    }
  };

  const handleDeleteColumn = () => {
    if (confirm(`Delete "${column.title}" column and all its cards?`)) {
      deleteColumn(column.id);
    }
  };

  const handleAddCard = () => {
    if (newCardTitle.trim()) {
      addCard(column.id, newCardTitle.trim(), newCardDescription.trim());
      setNewCardTitle("");
      setNewCardDescription("");
      setShowAddCard(false);
    }
  };

  const cards = column.cardIds
    .map((cardId) => boardData.cards[cardId])
    .filter(Boolean);

  return (
    <div className="flex-shrink-0 w-72 bg-gray-200 rounded-lg flex flex-col max-h-screen">
      <div className="p-4 border-b border-gray-300">
        {isEditingTitle ? (
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onBlur={handleTitleSave}
            onKeyDown={(e) => e.key === "Enter" && handleTitleSave()}
            onClick={(e) => e.stopPropagation()}
            className="font-bold text-gray-800 bg-white px-2 py-1 rounded border-2 border-blue-500 focus:outline-none w-full"
            autoFocus
          />
        ) : (
          <h2
            onClick={() => setIsEditingTitle(true)}
            className="font-bold text-gray-800 cursor-pointer hover:text-gray-600 flex justify-between items-center"
          >
            <span className="flex-1">{column.title}</span>
            <span className="text-sm text-gray-500 ml-2">{cards.length}</span>
          </h2>
        )}
        <button
          onClick={handleDeleteColumn}
          className="text-gray-500 hover:text-red-500 mt-2 text-sm"
        >
          Delete column
        </button>
      </div>

      <SortableContext
        items={column.cardIds}
        strategy={verticalListSortingStrategy}
      >
        <div
          ref={setNodeRef}
          className={`p-3 flex-1 overflow-y-auto flex flex-col ${isOver ? "bg-gray-300" : ""}`}
        >
          {cards.map((card) => (
            <Card key={card.id} card={card} columnId={column.id} />
          ))}
        </div>
      </SortableContext>

      <div className="p-3 border-t border-gray-300">
        {showAddCard ? (
          <div className="space-y-2">
            <input
              type="text"
              value={newCardTitle}
              onChange={(e) => setNewCardTitle(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAddCard()}
              placeholder="Card title"
              className="w-full px-3 py-2 rounded border focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
            />
            <textarea
              value={newCardDescription}
              onChange={(e) => setNewCardDescription(e.target.value)}
              placeholder="Description (optional)"
              className="w-full px-3 py-2 rounded border focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              rows={2}
            />
            <div className="flex gap-2">
              <button
                onClick={handleAddCard}
                className="flex-1 px-3 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                Add
              </button>
              <button
                onClick={() => {
                  setShowAddCard(false);
                  setNewCardTitle("");
                  setNewCardDescription("");
                }}
                className="flex-1 px-3 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setShowAddCard(true)}
            className="w-full px-3 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 flex items-center justify-center gap-2"
          >
            <span>+ Add card</span>
          </button>
        )}
      </div>
    </div>
  );
};
