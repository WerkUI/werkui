import type { Metadata } from "next";
import { ForgotPassword } from "@/components/elegant/auth";

export const metadata: Metadata = { title: "Reset password" };

export default function Page() {
  return <ForgotPassword />;
}
