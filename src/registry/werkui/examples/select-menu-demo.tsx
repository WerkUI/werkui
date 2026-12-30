import { Globe, Lock, Users } from "lucide-react";
import { SelectMenu } from "@/registry/werkui/select-menu";

export default function SelectMenuDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-5">
      <SelectMenu
        label="Who can see it"
        defaultValue="team"
        hint="You can change this later."
        options={[
          { value: "private", label: "Only me", icon: <Lock className="text-muted-foreground" /> },
          { value: "team", label: "My team", icon: <Users className="text-muted-foreground" /> },
          { value: "public", label: "Everyone with the link", icon: <Globe className="text-muted-foreground" /> },
        ]}
      />
      <SelectMenu
        label="Team"
        placeholder="Choose a team"
        error="Choose a team to continue."
        options={[
          { value: "design", label: "Design" },
          { value: "engineering", label: "Engineering" },
          { value: "marketing", label: "Marketing" },
          { value: "support", label: "Support", disabled: true },
        ]}
      />
    </div>
  );
}
