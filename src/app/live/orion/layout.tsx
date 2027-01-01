import { OrionLayout } from "@/components/orion/layout";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <OrionLayout>{children}</OrionLayout>;
}
