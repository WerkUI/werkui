import type { Metadata } from "next";
import { Customers } from "@/components/elegant/customers";

export const metadata: Metadata = { title: "Customers" };

export default function Page() {
  return <Customers />;
}
