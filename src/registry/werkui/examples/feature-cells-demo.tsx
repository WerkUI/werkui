import DemoCursorDemo from "@/registry/werkui/examples/demo-cursor-demo";
import TerminalDemo from "@/registry/werkui/examples/terminal-demo";
import { FeatureCell, FeatureCells } from "@/registry/werkui/feature-cells";

export default function FeatureCellsDemo() {
  return (
    <FeatureCells className="border md:grid-cols-2">
      <FeatureCell title="Small parts that respond." description="Every click gets an answer." media={<div className="px-6 pb-8 sm:px-10"><DemoCursorDemo /></div>} />
      <FeatureCell title="Owned, not installed." description="The source lands in your project." media={<div className="px-6 pb-8 sm:px-10"><TerminalDemo /></div>} />
      <FeatureCell href="#" title="Documentation" description="How to set it up." />
      <FeatureCell href="#" title="Changelog" description="What is new." />
    </FeatureCells>
  );
}
