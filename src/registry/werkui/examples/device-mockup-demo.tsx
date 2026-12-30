import Image from "next/image";
import { figmaTemplates } from "@/lib/figma-files";
import { DeviceMockup } from "@/registry/werkui/device-mockup";
import { GradientPanel } from "@/registry/werkui/gradient-panel";

export default function DeviceMockupDemo() {
  const { template } = figmaTemplates[1];
  const { desktop, mobile } = template.mockup;
  const fill = "h-full w-full object-cover object-left-top";
  return (
    <GradientPanel tone="sky" className="h-96 w-full max-w-3xl">
      <DeviceMockup
        desktop={<Image {...desktop} alt={`${template.title} on a desktop`} sizes="800px" className={fill} />}
        mobile={<Image {...mobile} alt={`${template.title} on a phone`} sizes="220px" className={fill} />}
      />
    </GradientPanel>
  );
}
