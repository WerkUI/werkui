import { Textarea } from "@/registry/werkui/textarea";

export default function TextareaDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <Textarea label="Message" placeholder="Tell us about your project" hint="The field grows while you type." />
      <Textarea label="Reason" defaultValue="Too short" error="Write at least 20 characters." />
    </div>
  );
}
