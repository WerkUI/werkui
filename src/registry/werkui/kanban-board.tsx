"use client";

import * as React from "react";
import { ArrowLeftRight, Clock, MessageCircle, Paperclip } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";

export type KanbanColumn = {
  id: string;
  title: string;
  /** Colour of the line on top of the column. */
  tone?: keyof typeof tones;
};

export type KanbanCard = {
  id: string;
  /** Id of the column the card is in. */
  column: string;
  title: string;
  /** Small label above the title, e.g. the team or the project. */
  label?: string;
  /** Time left or due date, e.g. "3 days". */
  due?: string;
  files?: number;
  comments?: number;
  /** Names of the people on the card. The first three are shown. */
  people?: string[];
};

export type KanbanBoardProps = Omit<React.ComponentProps<"div">, "onChange"> & {
  columns: KanbanColumn[];
  /** All cards. Their order in the list is their order in the column. */
  cards: KanbanCard[];
  /** Called with the new list after a card was moved. */
  onCardsChange: (cards: KanbanCard[]) => void;
  /** Shown at the end of every column, e.g. a button that adds a card. */
  columnFooter?: (column: KanbanColumn) => React.ReactNode;
  /** Shown in a column without cards. */
  empty?: React.ReactNode;
};

const tones = {
  primary: "bg-primary",
  "chart-1": "bg-chart-1",
  "chart-2": "bg-chart-2",
  "chart-3": "bg-chart-3",
  "chart-4": "bg-chart-4",
  "chart-5": "bg-chart-5",
  neutral: "bg-muted-foreground/50",
} as const;

/** Cards in columns, e.g. tasks by status. Drag a card to move it, or use the button on the card on phones and with the keyboard. */
export function KanbanBoard({ columns, cards, onCardsChange, columnFooter, empty = "Nothing here yet.", className, ...props }: KanbanBoardProps) {
  const [dragged, setDragged] = React.useState<string | null>(null);
  // The place the dragged card would land: before a card, or at the end of a column.
  const [target, setTarget] = React.useState<{ column: string; before?: string } | null>(null);
  const [message, setMessage] = React.useState("");

  const move = (id: string, column: string, before?: string) => {
    const card = cards.find((c) => c.id === id);
    if (!card || before === id) return;
    const rest = cards.filter((c) => c.id !== id);
    const at = before ? rest.findIndex((c) => c.id === before) : rest.length;
    onCardsChange([...rest.slice(0, at), { ...card, column }, ...rest.slice(at)]);
    setMessage(`${card.title} moved to ${columns.find((c) => c.id === column)?.title}.`);
  };

  const stop = () => {
    setDragged(null);
    setTarget(null);
  };

  return (
    <div className={cn("min-w-0", className)} {...props}>
      <div className="flex min-w-0 snap-x snap-mandatory scroll-px-1 items-start gap-4 overflow-x-auto p-1 pb-3 sm:snap-none">
        {columns.map((column) => {
          const list = cards.filter((c) => c.column === column.id);
          const over = target?.column === column.id;
          return (
            <section
              key={column.id}
              aria-label={`${column.title}, ${list.length} ${list.length === 1 ? "card" : "cards"}`}
              onDragOver={(e) => {
                if (!dragged) return;
                e.preventDefault();
                const before = (e.target as HTMLElement).closest<HTMLElement>("[data-card]")?.dataset.card;
                if (!over || target?.before !== before) setTarget({ column: column.id, before });
              }}
              onDrop={(e) => {
                e.preventDefault();
                if (dragged) move(dragged, column.id, target?.before);
                stop();
              }}
              className={cn(
                "relative flex w-[85%] shrink-0 snap-start flex-col gap-3 overflow-hidden rounded-xl bg-muted/60 p-3 pt-4 transition-colors sm:w-auto sm:min-w-60 sm:flex-1 sm:shrink",
                over && "bg-accent",
              )}
            >
              <span aria-hidden="true" className={cn("absolute inset-x-0 top-0 h-1", tones[column.tone ?? "primary"])} />
              <div className="flex items-center justify-between gap-3 px-1 text-sm">
                <h3 className="min-w-0 truncate font-medium">{column.title}</h3>
                <span className="shrink-0 rounded-full border bg-card px-2 py-0.5 text-xs text-muted-foreground tabular-nums" aria-hidden="true">
                  {list.length}
                </span>
              </div>
              <ul className="flex min-h-16 flex-col gap-3">
                {list.map((card) => (
                  <li
                    key={card.id}
                    data-card={card.id}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.effectAllowed = "move";
                      e.dataTransfer.setData("text/plain", card.title);
                      setDragged(card.id);
                    }}
                    onDragEnd={stop}
                    className={cn(
                      "relative flex cursor-grab flex-col gap-3 rounded-lg border bg-card p-4 text-card-foreground shadow-xs transition-[box-shadow,opacity] hover:shadow-md active:cursor-grabbing motion-reduce:transition-none",
                      dragged === card.id && "opacity-40",
                      dragged && target?.before === card.id && dragged !== card.id && "before:absolute before:inset-x-0 before:-top-2 before:h-0.5 before:rounded-full before:bg-primary",
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        {card.label ? <p className="mb-1 text-xs font-medium text-primary-text">{card.label}</p> : null}
                        <p className="text-sm font-medium text-pretty">{card.title}</p>
                      </div>
                      {/* A native select under the icon, so moving also works by touch and with the keyboard. */}
                      <span className="relative -mt-1 -mr-1 grid size-7 shrink-0 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground has-focus-visible:ring-2 has-focus-visible:ring-ring">
                        <ArrowLeftRight aria-hidden="true" strokeWidth={1.5} className="size-3.5" />
                        <select
                          aria-label={`Move ${card.title} to`}
                          value={column.id}
                          onChange={(e) => move(card.id, e.target.value)}
                          className="absolute inset-0 cursor-pointer appearance-none text-foreground opacity-0 [&>option]:bg-popover [&>option]:text-popover-foreground"
                        >
                          {columns.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.title}
                            </option>
                          ))}
                        </select>
                      </span>
                    </div>
                    {card.due || card.files || card.comments || card.people?.length ? (
                      <div className="flex min-h-7 flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground tabular-nums">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 [&_svg]:size-3.5 [&_svg]:[stroke-width:1.5] [&>span]:inline-flex [&>span]:items-center [&>span]:gap-1">
                          {card.due ? (
                            <span>
                              <Clock aria-hidden="true" />
                              {card.due}
                            </span>
                          ) : null}
                          {card.files ? (
                            <span>
                              <Paperclip aria-hidden="true" />
                              {card.files} <span className="sr-only">files</span>
                            </span>
                          ) : null}
                          {card.comments ? (
                            <span>
                              <MessageCircle aria-hidden="true" />
                              {card.comments} <span className="sr-only">comments</span>
                            </span>
                          ) : null}
                        </div>
                        {card.people?.length ? (
                          <div className="flex -space-x-1" role="img" aria-label={card.people.join(", ")}>
                            {card.people.slice(0, 3).map((name) => (
                              <Avatar key={name} name={name} size="sm" className="rounded-full ring-2 ring-card" aria-hidden />
                            ))}
                          </div>
                        ) : null}
                      </div>
                    ) : null}
                  </li>
                ))}
                {list.length === 0 ? <li className="grid min-h-16 place-items-center rounded-lg border border-dashed p-3 text-center text-xs text-muted-foreground">{empty}</li> : null}
              </ul>
              {columnFooter?.(column)}
            </section>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        {message}
      </p>
    </div>
  );
}
