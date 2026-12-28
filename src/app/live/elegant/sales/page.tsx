import type { Metadata } from "next";
import { Sales } from "@/components/elegant/sales";

export const metadata: Metadata = { title: "Sales" };

export default function Page() {
  return <Sales />;
}
