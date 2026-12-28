import { Bell } from "lucide-react";
import { Topbar, TopbarMenu, TopbarSearch, TopbarUser } from "@/registry/werkui/topbar";

export default function TopbarDemo() {
  return (
    <Topbar title="Dashboard" titleAs="h2" className="w-full max-w-5xl">
      <TopbarSearch />
      <TopbarMenu label="Notifications, 1 new" icon={<Bell />} dot>
        <p className="p-2.5">
          <span className="block font-medium">New order from Ava Chen</span>
          <span className="text-muted-foreground">2 minutes ago</span>
        </p>
      </TopbarMenu>
      <TopbarUser name="Sam Lee">
        <a href="#" className="block rounded-md p-2.5 font-medium hover:bg-muted">
          Sign out
        </a>
      </TopbarUser>
    </Topbar>
  );
}
