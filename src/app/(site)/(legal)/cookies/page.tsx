import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/site/legal-page";

export const metadata: Metadata = { title: "Cookies", description: "Which cookies WerkUI uses with your consent, and which settings your browser remembers." };

const sections: LegalSection[] = [
  {
    id: "analytics-cookies",
    title: "Cookies of Google Analytics",
    body: (
      <>
        <p>These cookies are only set after you press Accept in the cookie banner. Without your consent nothing is loaded from Google.</p>
        <ul>
          <li><code>_ga</code>: tells visitors apart with a random number, kept for 2 years</li>
          <li><code>_ga_EGGP4GK8SG</code>: remembers the state of your visit, kept for 2 years</li>
        </ul>
        <p>The legal basis is your consent (section 25 (1) of the German TDDDG and Art. 6 (1) (a) GDPR). What Google Analytics records is in the <Link href="/privacy#google-analytics">privacy policy</Link>. We set no other cookies and show no advertising.</p>
      </>
    ),
  },
  {
    id: "choice",
    title: "Change your choice",
    body: (
      <>
        <p>Press Cookie settings at the end of any page and choose again. If you decline, the measurement stops at once and the cookies above are deleted. Declining has no disadvantage: every part of the website works the same.</p>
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
          <li><code>cookie-consent</code>: your answer in the cookie banner, so we do not ask on every visit</li>
          <li><code>theme</code>: light, dark or the setting of your system</li>
          <li><code>color-scheme</code>: the colour theme you picked in the menu</li>
          <li><code>dark-admin-mode</code>, <code>dark-admin-scheme</code>, <code>elegant-mode</code>, <code>elegant-scheme</code>, <code>mint-mode</code>, <code>mint-scheme</code>: the same two choices in the live previews of these templates</li>
        </ul>
        <p>They are only there to respect your choices and to show the website the way you asked for, so no consent is needed (section 25 (2) no. 2 of the German TDDDG).</p>
      </>
    ),
  },
  {
    id: "delete",
    title: "How to delete them",
    body: (
      <>
        <p>Clear the website data for werkui.com in the settings of your browser. The website then opens in its standard look and asks about cookies again.</p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes",
    body: (
      <>
        <p>If we add another tool that needs cookies, we list it here and ask you first. Vercel Web Analytics also counts visits, without cookies and without storing anything on your device. What else happens to your data is in the <Link href="/privacy">privacy policy</Link>.</p>
      </>
    ),
  },
];

export default function Page() {
  return <LegalPage href="/cookies" title="Cookies" intro="WerkUI only sets cookies for statistics, and only if you accept them. Your browser also remembers how you like to see the website." updated="29 December 2026" sections={sections} />;
}
