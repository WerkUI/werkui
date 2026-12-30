"use client";

import * as React from "react";
import { FileText, Upload, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type FileUploaderProps = Omit<React.ComponentProps<"input">, "type" | "onChange" | "value"> & {
  label?: React.ReactNode;
  /** What is allowed, e.g. "PNG or PDF, up to 10 MB". */
  hint?: React.ReactNode;
  /** Called with the files that were dropped or chosen. You check the size and upload them. */
  onFiles?: (files: File[]) => void;
};

/** Drop files here, or press to choose them. className goes to the wrapper. */
export function FileUploader({ label = "Drop files here or browse", hint, onFiles, disabled, id, className, ...props }: FileUploaderProps) {
  const auto = React.useId();
  const field = id ?? auto;
  const [over, setOver] = React.useState(false);
  return (
    <label
      htmlFor={field}
      data-over={over || undefined}
      onDragOver={(event) => {
        event.preventDefault();
        if (!disabled) setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(event) => {
        event.preventDefault();
        setOver(false);
        const files = Array.from(event.dataTransfer.files);
        if (!disabled && files.length > 0) onFiles?.(props.multiple ? files : files.slice(0, 1));
      }}
      className={cn(
        "flex w-full min-w-0 cursor-pointer flex-col items-center gap-1 rounded-xl border border-dashed border-muted-foreground/40 bg-card px-4 py-8 text-center text-sm transition-colors hover:border-primary hover:bg-accent/40 has-focus-visible:border-ring has-focus-visible:ring-2 has-focus-visible:ring-ring has-disabled:cursor-not-allowed has-disabled:opacity-50 data-over:border-primary data-over:bg-accent",
        className,
      )}
    >
      <input
        id={field}
        type="file"
        disabled={disabled}
        aria-describedby={hint ? `${field}-hint` : undefined}
        onChange={(event) => {
          const files = Array.from(event.target.files ?? []);
          if (files.length > 0) onFiles?.(files);
          // So the same file can be chosen again.
          event.target.value = "";
        }}
        className="sr-only"
        {...props}
      />
      <span aria-hidden className="mb-2 grid size-10 place-items-center rounded-lg border bg-background text-muted-foreground">
        <Upload className="size-5" strokeWidth={1.5} />
      </span>
      <span className="font-medium text-foreground">{label}</span>
      {hint ? (
        <span id={`${field}-hint`} className="text-xs text-muted-foreground">
          {hint}
        </span>
      ) : null}
    </label>
  );
}

export type FileItemProps = React.ComponentProps<"div"> & {
  name: string;
  /** Line under the name, e.g. "1.2 MB". */
  detail?: React.ReactNode;
  /** 0 to 100 while the file uploads. */
  progress?: number;
  /** What went wrong. */
  error?: React.ReactNode;
  onRemove?: () => void;
};

/** One file with its progress or its error. */
export function FileItem({ name, detail, progress, error, onRemove, className, ...props }: FileItemProps) {
  const uploading = progress !== undefined && progress < 100 && !error;
  return (
    <div className={cn("flex min-w-0 items-center gap-3 rounded-xl border bg-card p-3 text-sm", error ? "border-destructive" : null, className)} {...props}>
      <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground">
        <FileText className="size-4" strokeWidth={1.5} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{name}</p>
        {uploading ? (
          <div role="progressbar" aria-label={`Uploading ${name}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)} className="mt-2 h-1.5 overflow-hidden rounded-full bg-primary/20">
            <div className="h-full rounded-full bg-primary transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${progress}%` }} />
          </div>
        ) : (
          <p role={error ? "alert" : undefined} className={cn("truncate text-xs", error ? "text-destructive" : "text-muted-foreground")}>
            {error ?? detail}
          </p>
        )}
      </div>
      {onRemove ? (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${name}`}
          className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          <X className="size-4" strokeWidth={1.5} aria-hidden />
        </button>
      ) : null}
    </div>
  );
}
