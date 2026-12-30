import { WordRotate } from "@/registry/werkui/word-rotate";

export default function WordRotateDemo() {
  return (
    <h2 className="text-center text-3xl font-semibold tracking-tight sm:text-4xl">
      Built for every
      <span className="block">
        <WordRotate className="text-primary-text" words={["startup.", "agency.", "SaaS.", "freelancer.", "product team."]} />
      </span>
    </h2>
  );
}
