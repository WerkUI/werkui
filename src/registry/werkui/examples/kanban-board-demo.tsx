"use client";

import * as React from "react";
import { KanbanBoard, type KanbanCard } from "@/registry/werkui/kanban-board";

const start: KanbanCard[] = [
  { id: "1", column: "todo", label: "Marketing", title: "Write the pricing page", due: "12 days", files: 7, comments: 8, people: ["Mia Torres", "Ben Okafor"] },
  { id: "2", column: "todo", label: "Design", title: "Colours for dark mode", due: "9 days", comments: 5, people: ["Kenji Mori"] },
  { id: "3", column: "progress", label: "Development", title: "Search results page", due: "5 days", files: 2, people: ["Samir Haddad", "Nora Feld"] },
  { id: "4", column: "done", label: "Development", title: "Invoice email", files: 5, comments: 13, people: ["Samir Haddad"] },
];

export default function KanbanBoardDemo() {
  const [cards, setCards] = React.useState(start);
  return (
    <KanbanBoard
      className="w-full"
      columns={[
        { id: "todo", title: "To do", tone: "chart-4" },
        { id: "progress", title: "In progress" },
        { id: "done", title: "Done", tone: "neutral" },
      ]}
      cards={cards}
      onCardsChange={setCards}
    />
  );
}
