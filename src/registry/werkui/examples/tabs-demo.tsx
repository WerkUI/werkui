import { Bell, CreditCard, User } from "lucide-react";
import { Tabs } from "@/registry/werkui/tabs";

const text = "text-muted-foreground";

export default function TabsDemo() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-10">
      <Tabs
        label="Period"
        defaultValue="30"
        items={[
          { value: "7", label: "7 days", content: <p className={text}>1,204 visitors this week.</p> },
          { value: "30", label: "30 days", content: <p className={text}>5,318 visitors in 30 days.</p> },
          { value: "365", label: "12 months", content: <p className={text}>61,870 visitors in a year.</p> },
        ]}
      />
      <Tabs
        label="Project"
        variant="underline"
        items={[
          { value: "overview", label: "Overview", content: <p className={text}>What the team is working on.</p> },
          { value: "tasks", label: "Tasks", count: 8, content: <p className={text}>Eight open tasks.</p> },
          { value: "files", label: "Files", content: <p className={text}>Everything people uploaded.</p> },
          { value: "archive", label: "Archive", disabled: true },
        ]}
      />
      <Tabs
        label="Settings"
        variant="vertical"
        items={[
          { value: "profile", label: "Profile", icon: <User />, content: <p className={text}>Your name, picture and email address.</p> },
          { value: "alerts", label: "Notifications", icon: <Bell />, content: <p className={text}>When we write to you.</p> },
          { value: "billing", label: "Billing", icon: <CreditCard />, content: <p className={text}>Your plan and your invoices.</p> },
        ]}
      />
    </div>
  );
}
