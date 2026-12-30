import { WerkuiLogo } from "@/components/site/werkui-logo";
import { MotionLogo, NextLogo, ReactLogo, ShadcnLogo, TailwindLogo, TypeScriptLogo } from "@/registry/werkui/brand-logos";
import { LogoHub } from "@/registry/werkui/logo-hub";

export default function LogoHubDemo() {
  return (
    <LogoHub
      className="max-w-5xl"
      left={[
        { name: "React", icon: <ReactLogo /> },
        { name: "Next.js", icon: <NextLogo /> },
        { name: "Tailwind CSS", icon: <TailwindLogo /> },
      ]}
      right={[
        { name: "TypeScript", icon: <TypeScriptLogo /> },
        { name: "Motion", icon: <MotionLogo /> },
        { name: "shadcn CLI", icon: <ShadcnLogo /> },
      ]}
    >
      <WerkuiLogo className="h-6 sm:h-8" />
    </LogoHub>
  );
}
