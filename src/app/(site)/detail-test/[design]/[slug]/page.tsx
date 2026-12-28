import type { Metadata } from "next";
import { Suspense } from "react";
import { DraftDetail } from "@/components/site/draft/detail";

type Params = { params: Promise<{ design: string; slug: string }> };

export const metadata: Metadata = { robots: { index: false } };

export function generateStaticParams() {
  return ["1", "2", "3", "mix", "cards", "list", "rows"].flatMap((design) => ["dark-admin", "saas-landing"].map((slug) => ({ design, slug })));
}

async function Draft({ params }: Params) {
  return <DraftDetail {...await params} />;
}

export default function Page({ params }: Params) {
  return <Suspense><Draft params={params} /></Suspense>;
}
