import { Bold, Italic, Underline } from "lucide-react";
import { Button, ButtonGroup, IconButton } from "@/registry/werkui/button";
import { Tooltip, TooltipProvider } from "@/registry/werkui/tooltip";

export default function TooltipDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <TooltipProvider>
        <ButtonGroup label="Text style">
          <Tooltip content="Bold">
            <IconButton label="Bold"><Bold /></IconButton>
          </Tooltip>
          <Tooltip content="Italic">
            <IconButton label="Italic"><Italic /></IconButton>
          </Tooltip>
          <Tooltip content="Underline">
            <IconButton label="Underline"><Underline /></IconButton>
          </Tooltip>
        </ButtonGroup>
      </TooltipProvider>
      <Tooltip side="bottom" content="Everyone in your team gets an email.">
        <Button>Publish</Button>
      </Tooltip>
    </div>
  );
}
