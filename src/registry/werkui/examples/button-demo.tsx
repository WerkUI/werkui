import { ArrowRight, ChevronLeft, ChevronRight, Download, Plus, Settings, Trash2 } from "lucide-react";
import { Button, ButtonGroup, IconButton } from "@/registry/werkui/button";

export default function ButtonDemo() {
  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-5">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button>
          Get started <ArrowRight aria-hidden />
        </Button>
        <Button variant="secondary">Learn more</Button>
        <Button variant="outline">
          <Download aria-hidden /> Export
        </Button>
        <Button variant="ghost">Cancel</Button>
        <Button variant="destructive">
          <Trash2 aria-hidden /> Delete
        </Button>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button size="xs">Extra small</Button>
        <Button size="sm">Small</Button>
        <Button>Medium</Button>
        <Button size="lg">Large</Button>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button loading>Saving</Button>
        <Button disabled>Disabled</Button>
        <IconButton label="Add">
          <Plus />
        </IconButton>
        <IconButton label="Settings" variant="ghost">
          <Settings />
        </IconButton>
        <ButtonGroup label="Week">
          <IconButton label="Previous week">
            <ChevronLeft />
          </IconButton>
          <Button variant="outline">This week</Button>
          <IconButton label="Next week">
            <ChevronRight />
          </IconButton>
        </ButtonGroup>
      </div>
    </div>
  );
}
