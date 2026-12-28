import { DarkAdminLayout } from "@/components/dark-admin/layout";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <DarkAdminLayout>{children}</DarkAdminLayout>;
}
