"use client";

import * as React from "react";
import { Hash } from "lucide-react";
import { Tag } from "@/registry/werkui/tag";

const all = ["Design", "Engineering", "Marketing", "Sales"];

export default function TagDemo() {
  const [tags, setTags] = React.useState(all);
  return (
    <div className="flex min-h-20 w-full max-w-md flex-col items-center justify-center gap-4">
      <div className="flex flex-wrap justify-center gap-2">
        {tags.map((tag) => (
          <Tag key={tag} onRemove={() => setTags(tags.filter((t) => t !== tag))}>
            {tag}
          </Tag>
        ))}
        {tags.length === 0 ? (
          <button type="button" onClick={() => setTags(all)} className="cursor-pointer rounded-sm text-sm text-primary-text underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
            Bring them back
          </button>
        ) : null}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Tag size="sm" icon={<Hash />}>landing-page</Tag>
        <Tag size="sm" icon={<Hash />}>dashboard</Tag>
      </div>
    </div>
  );
}
