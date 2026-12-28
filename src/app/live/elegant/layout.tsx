import { ElegantLayout } from "@/components/elegant/layout";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <ElegantLayout>{children}</ElegantLayout>;
}
