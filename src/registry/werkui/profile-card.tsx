import * as React from "react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";

export type ProfileCardProps = Omit<React.ComponentProps<"div">, "children" | "role"> & {
  name: string;
  /** Line under the name, e.g. the job or the city. */
  description?: React.ReactNode;
  /** Image URL. Initials are shown when missing. */
  avatar?: string;
  /** Heading level of the name. */
  titleAs?: "h2" | "h3";
  /** Round links or buttons under the name. Use ProfileCardLink. */
  links?: React.ReactNode;
  /** Facts about the person, one per line. */
  details?: { label: string; value: React.ReactNode }[];
  /** Button at the bottom. It gets the full width. */
  action?: React.ReactNode;
};

/** A person at a glance: picture, name, quick links and a list of facts. */
export function ProfileCard({ name, description, avatar, titleAs: Title = "h3", links, details = [], action, className, ...props }: ProfileCardProps) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-5 rounded-xl border bg-card p-5 text-card-foreground shadow-sm", className)} {...props}>
      <div className="flex min-w-0 flex-col items-center gap-3 pt-1 text-center">
        <Avatar name={name} src={avatar} size="xl" tone="neutral" aria-hidden />
        <div className="min-w-0">
          <Title className="text-xl font-semibold tracking-tight text-balance">{name}</Title>
          {description ? <p className="mt-1 text-sm text-pretty text-muted-foreground">{description}</p> : null}
        </div>
        {links ? <div className="flex flex-wrap justify-center gap-2 pt-1">{links}</div> : null}
      </div>
      {details.length > 0 ? (
        <dl className="border-t text-sm">
          {details.map((d) => (
            <div key={d.label} className="flex min-w-0 items-center justify-between gap-4 border-b py-3 last:border-b-0">
              <dt className="shrink-0 text-muted-foreground">{d.label}</dt>
              <dd className="min-w-0 truncate font-medium tabular-nums">{d.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      {action ? <div className="*:w-full">{action}</div> : null}
    </div>
  );
}

/** Small square link with an icon. Give it an aria-label. */
export function ProfileCardLink({ className, ...props }: React.ComponentProps<"a">) {
  return (
    <a
      className={cn(
        "grid size-9 place-items-center rounded-lg border bg-card transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none [&>svg]:size-4 [&>svg]:[stroke-width:1.5]",
        className,
      )}
      {...props}
    />
  );
}
