import type { Metadata } from "next";
import { Ecommerce } from "@/components/dark-admin/ecommerce";

export const metadata: Metadata = { title: "E-commerce" };

export default function Page() {
  return <Ecommerce />;
}
