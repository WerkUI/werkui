import { Mail } from "lucide-react";
import { Input } from "@/registry/werkui/input";

export default function InputDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <Input label="Full name" placeholder="Jane Cooper" autoComplete="off" />
      <Input label="Work email" type="email" icon={<Mail />} placeholder="jane@company.com" hint="We only use it to sign you in." autoComplete="off" />
      <Input label="Website" addonBefore="https://" addonAfter=".com" placeholder="acme" autoComplete="off" />
      <Input label="Workspace" defaultValue="acme" error="This name is taken. Try acme-team." autoComplete="off" />
    </div>
  );
}
