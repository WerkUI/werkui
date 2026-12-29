import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/site/legal-page";

export const metadata: Metadata = { title: "Cookies", description: "WerkUI sets no cookies. See which display settings your browser remembers." };

const sections: LegalSection[] = [
  {
    id: "cookies",
    title: "No cookies",
    body: (
      <>
        <p>We set no cookies and show no advertising. Visits are counted with Vercel Web Analytics, which works without cookies and stores nothing on your device. What it records is in the <Link href="/privacy#analytics">privacy policy</Link>.</p>
      </>
    ),
  },
  {
    id: "local-storage",
    title: "What your browser remembers",
    body: (
      <>
        <p>These settings are kept in the local storage of your browser. They stay on your device and are never sent to us.</p>
        <ul>
          <li><code>theme</code>: light, dark or the setting of your system</li>
          <li><code>color-scheme</code>: the colour theme you picked in the menu</li>
          <li><code>dark-admin-mode</code>, <code>dark-admin-scheme</code>, <code>elegant-mode</code>, <code>elegant-scheme</code>: the same two choices in the live previews of these templates</li>
        </ul>
        <p>They are only there to show the website the way you asked for, so no consent is needed (section 25 (2) no. 2 of the German TDDDG).</p>
      </>
    ),
  },
  {
    id: "delete",
    title: "How to delete them",
    body: (
      <>
        <p>Clear the website data for werkui.com in the settings of your browser. The website then opens in its standard look again.</p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes",
    body: (
      <>
        <p>If we ever add a tool that needs cookies, we list it here and ask you first. What else happens to your data is in the <Link href="/privacy">privacy policy</Link>.</p>
      </>
    ),
  },
];

export default function Page() {
  return <LegalPage href="/cookies" title="Cookies" intro="WerkUI sets no cookies, so there is no cookie banner. Your browser only remembers how you like to see the website." updated="29 December 2026" sections={sections} />;
}
