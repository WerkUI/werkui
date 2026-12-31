import { MintLayout } from "@/components/mint/layout";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <MintLayout>{children}</MintLayout>;
}
