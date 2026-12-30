import { AntigravityLogo, AppleLogo, ChatGPTLogo, ClaudeLogo, CodexLogo, FigmaLogo, GitHubLogo, GoogleLogo, GrokLogo, MotionLogo, NextLogo, PerplexityLogo, ProductHuntLogo, ReactLogo, ShadcnLogo, TailwindLogo, TypeScriptLogo, ViteLogo, XLogo } from "@/registry/werkui/brand-logos";

const logos = [
  { name: "Claude", Logo: ClaudeLogo },
  { name: "Codex", Logo: CodexLogo },
  { name: "Antigravity", Logo: AntigravityLogo },
  { name: "Grok", Logo: GrokLogo },
  { name: "ChatGPT", Logo: ChatGPTLogo },
  { name: "Perplexity", Logo: PerplexityLogo },
  { name: "Figma", Logo: FigmaLogo },
  { name: "React", Logo: ReactLogo },
  { name: "Next.js", Logo: NextLogo },
  { name: "Tailwind CSS", Logo: TailwindLogo },
  { name: "TypeScript", Logo: TypeScriptLogo },
  { name: "Motion", Logo: MotionLogo },
  { name: "shadcn", Logo: ShadcnLogo },
  { name: "Vite", Logo: ViteLogo },
  { name: "GitHub", Logo: GitHubLogo },
  { name: "Google", Logo: GoogleLogo },
  { name: "Apple", Logo: AppleLogo },
  { name: "X", Logo: XLogo },
  { name: "Product Hunt", Logo: ProductHuntLogo },
];

export default function BrandLogosDemo() {
  return (
    <ul className="flex flex-wrap justify-center gap-3">
      {logos.map(({ name, Logo }) => (
        <li key={name} className="flex w-28 flex-col items-center gap-3 rounded-xl border bg-card p-4 text-sm font-medium">
          <Logo className="size-8" />
          {name}
        </li>
      ))}
    </ul>
  );
}
