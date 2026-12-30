import { Sparkles } from "lucide-react";
import { Badge } from "@/registry/werkui/badge";

export default function BadgeDemo() {
  return (
    <div className="flex w-full max-w-md flex-col items-center gap-4">
      <div className="flex flex-wrap justify-center gap-2">
        <Badge>
          <Sparkles aria-hidden /> New
        </Badge>
        <Badge color="neutral">Draft</Badge>
        <Badge color="success" dot>Paid</Badge>
        <Badge color="warning" dot>Pending</Badge>
        <Badge color="error" dot>Failed</Badge>
        <Badge color="info">Beta</Badge>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Badge size="xs">12</Badge>
        <Badge size="sm">Pro plan</Badge>
        <Badge size="md">Most popular</Badge>
      </div>
    </div>
  );
}
