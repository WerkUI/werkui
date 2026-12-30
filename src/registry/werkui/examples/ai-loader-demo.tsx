import { AiLoader } from "@/registry/werkui/ai-loader";
import { LiveAgent } from "@/registry/werkui/examples/live-demos";

export default function AiLoaderDemo() {
  return (
    <div className="grid w-full max-w-3xl items-start gap-4 sm:grid-cols-2">
      <LiveAgent />
      <div className="flex flex-col gap-8 rounded-xl border bg-card p-6 shadow-sm">
        <AiLoader />
        <AiLoader variant="thinking" />
        <AiLoader variant="skeleton" />
      </div>
    </div>
  );
}
