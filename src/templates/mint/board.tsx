"use client";

import * as React from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { KanbanBoard } from "@/components/ui/kanban-board";
import { Modal } from "@/components/ui/modal";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { columns, tasks as sample } from "./data";
import { useSearch } from "./layout";
import { matches } from "./ui";

const teams = ["All", "Design", "Development", "Marketing", "Research"];

export function Board() {
  const query = useSearch();
  const [tasks, setTasks] = React.useState(sample);
  const [team, setTeam] = React.useState("All");
  const [open, setOpen] = React.useState(false);
  const shown = tasks.filter((t) => (team === "All" || t.label === team) && matches(query, t.title, t.label ?? ""));

  const add = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const title = String(new FormData(e.currentTarget).get("title")).trim();
    if (!title) return;
    setTasks([{ id: `t${tasks.length + 1}`, column: "todo", label: team === "All" ? "Design" : team, title }, ...tasks]);
    setOpen(false);
  };

  return (
    <>
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
        <SegmentedControl className="max-sm:w-full" label="Team" options={teams.map((label) => ({ value: label, label }))} value={team} onValueChange={setTeam} />
        <Button className="max-sm:w-full" onClick={() => setOpen(true)}>
          <Plus aria-hidden />
          Add task
        </Button>
      </div>
      {/* The tasks a filter hides keep their place at the end of the list. */}
      <KanbanBoard columns={columns} cards={shown} onCardsChange={(cards) => setTasks([...cards, ...tasks.filter((t) => !shown.includes(t))])} />
      <Modal
        open={open}
        onOpenChange={setOpen}
        title="Add task"
        description="It starts in the To do column."
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="add-task">
              Add task
            </Button>
          </>
        }
      >
        <form id="add-task" onSubmit={add}>
          <Input label="What needs to be done?" name="title" required autoComplete="off" placeholder="Write the welcome email" />
        </form>
      </Modal>
    </>
  );
}
