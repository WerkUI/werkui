import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { SiteFooter } from "@/components/site/site-footer";

export const metadata: Metadata = { title: "Footer designs", robots: { index: false } };

// Temporary: the designs side by side until one is chosen.
export default function Page() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <main className="space-y-16 pt-10 [--page-width:87.5rem]">
        {(["serif", "lower", "upper"] as const).map((design, i) => (
          <section key={design}>
            <h2 className="mb-4 px-6 text-center text-xl font-semibold">Design {i + 1}</h2>
            <SiteFooter design={design} />
          </section>
        ))}
      </main>
    </ThemeProvider>
  );
}
