import { useState } from "react";
import {
  DndContext,
  DragOverlay,
  closestCorners,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { Column } from "./Column";
import { useBoard } from "../context/BoardContext";

export const Board = () => {
  const { boardData, addColumn, moveCard, resetBoard } = useBoard();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [showAddColumn, setShowAddColumn] = useState(false);
  const [newColumnTitle, setNewColumnTitle] = useState("");

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    const activeColumn = boardData.columns.find((col) =>
      col.cardIds.includes(activeId),
    );
    const overColumn = boardData.columns.find((col) =>
      col.cardIds.includes(overId),
    );

    if (!activeColumn) return;

    if (!overColumn) {
      moveCard(activeId, activeColumn.id, overId, 0);
      return;
    }

    const activeIndex = activeColumn.cardIds.indexOf(activeId);
    const overIndex = overColumn.cardIds.indexOf(overId);

    if (activeIndex === -1 || overIndex === -1) return;

    moveCard(
      activeId,
      activeColumn.id,
      overColumn.id,
      overColumn.id === activeColumn.id
        ? overIndex > activeIndex
          ? overIndex
          : overIndex
        : overColumn.cardIds.includes(activeId)
          ? overColumn.cardIds.indexOf(activeId)
          : overIndex,
    );
  };

  const handleAddColumn = () => {
    if (newColumnTitle.trim()) {
      addColumn(newColumnTitle.trim());
      setNewColumnTitle("");
      setShowAddColumn(false);
    }
  };

  const activeCard = activeId
    ? Object.values(boardData.cards).find((card) => card.id === activeId)
    : null;

  return (
    <DndContext
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="flex flex-col h-screen bg-gray-100">
        <div className="bg-gray-800 text-white p-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Kanban Board</h1>
          <button
            onClick={() => {
              if (
                confirm(
                  "Are you sure you want to reset the board? All data will be lost.",
                )
              ) {
                resetBoard();
              }
            }}
            className="px-4 py-2 bg-red-500 rounded hover:bg-red-600"
          >
            Reset Board
          </button>
        </div>

        <div className="flex flex-1 overflow-x-auto p-6 gap-4">
          {boardData.columns.map((column) => (
            <Column key={column.id} column={column} />
          ))}

          <div className="flex-shrink-0 w-72">
            {showAddColumn ? (
              <div className="bg-gray-200 rounded-lg p-4 space-y-2">
                <input
                  type="text"
                  value={newColumnTitle}
                  onChange={(e) => setNewColumnTitle(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAddColumn()}
                  placeholder="Column title"
                  className="w-full px-3 py-2 rounded border focus:outline-none focus:ring-2 focus:ring-blue-500"
                  autoFocus
                />
                <div className="flex gap-2">
                  <button
                    onClick={handleAddColumn}
                    className="flex-1 px-3 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                  >
                    Add
                  </button>
                  <button
                    onClick={() => {
                      setShowAddColumn(false);
                      setNewColumnTitle("");
                    }}
                    className="flex-1 px-3 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setShowAddColumn(true)}
                className="w-full px-4 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 border-2 border-dashed border-gray-400 hover:border-gray-500 transition-colors"
              >
                + Add column
              </button>
            )}
          </div>
        </div>
      </div>

      <DragOverlay>
        {activeCard ? (
          <div className="bg-white p-4 rounded-lg shadow-lg opacity-50">
            <h3 className="font-semibold text-gray-800">{activeCard.title}</h3>
            {activeCard.description && (
              <p className="text-sm text-gray-600 mt-2">
                {activeCard.description}
              </p>
            )}
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
};
