import type { Metadata } from "next";
import { Sales } from "@/components/orion/sales";

export const metadata: Metadata = { title: "Sales" };

export default function Page() {
  return <Sales />;
}
