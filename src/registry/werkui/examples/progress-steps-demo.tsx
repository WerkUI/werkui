import { ProgressSteps } from "@/registry/werkui/progress-steps";

export default function ProgressStepsDemo() {
  return (
    <div className="w-full max-w-2xl">
      <ProgressSteps
        current={3}
        steps={[
          { title: "Account", description: "Name and email" },
          { title: "Workspace", description: "Name and logo" },
          { title: "Team", description: "Invite people" },
          { title: "Finish", description: "Start your first project" },
        ]}
      />
    </div>
  );
}
