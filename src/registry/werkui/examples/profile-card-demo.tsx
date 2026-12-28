import { CalendarDays, Mail, MessageSquare } from "lucide-react";
import { ProfileCard, ProfileCardLink } from "@/registry/werkui/profile-card";

export default function ProfileCardDemo() {
  return (
    <ProfileCard
      className="w-full max-w-85"
      name="Ava Chen"
      description="Product designer, Berlin"
      links={
        <>
          <ProfileCardLink href="mailto:ava@example.com" aria-label="Email Ava Chen">
            <Mail />
          </ProfileCardLink>
          <ProfileCardLink href="#" aria-label="Message Ava Chen">
            <MessageSquare />
          </ProfileCardLink>
          <ProfileCardLink href="#" aria-label="Plan a call with Ava Chen">
            <CalendarDays />
          </ProfileCardLink>
        </>
      }
      details={[
        { label: "Email", value: "ava@example.com" },
        { label: "Customer since", value: "Mar 2024" },
        { label: "Orders", value: "24" },
        { label: "Total spent", value: "$768" },
      ]}
      action={
        <button type="button" className="h-10 cursor-pointer rounded-lg border bg-card text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
          View full profile
        </button>
      }
    />
  );
}
