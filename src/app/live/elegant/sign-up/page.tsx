import type { Metadata } from "next";
import { SignUp } from "@/components/elegant/auth";

export const metadata: Metadata = { title: "Sign up" };

export default function Page() {
  return <SignUp />;
}
