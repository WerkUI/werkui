import { Terminal } from "@/registry/werkui/terminal";

const Done = ({ children }: { children: React.ReactNode }) => (
  <>
    <span className="text-success">✔</span> {children}
  </>
);

export default function TerminalDemo() {
  return (
    <Terminal
      className="max-w-xl"
      name="my-app"
      every={6}
      command="npx shadcn@latest add https://www.werkui.com/r/pricing-cards.json"
      output={[
        <Done key="1">Checking registry.</Done>,
        <Done key="2">Created 1 file:</Done>,
        <span key="3" className="block pl-4 text-muted-foreground">components/pricing-cards.tsx</span>,
        <span key="4" className="mt-2 block text-primary-text">The file is in your project. Change anything.</span>,
      ]}
    />
  );
}
