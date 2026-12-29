import type { Metadata } from "next";
import Link from "next/link";
import { Address, Contact, LegalPage, type LegalSection } from "@/components/site/legal-page";
import { operator } from "@/lib/legal";

export const metadata: Metadata = { title: "Privacy policy", description: "What happens to your data when you visit WerkUI." };

const sections: LegalSection[] = [
  {
    id: "controller",
    title: "Who is responsible",
    body: (
      <>
        <p>The controller for data processing on this website is:</p>
        <Address />
        <Contact />
      </>
    ),
  },
  {
    id: "hosting",
    title: "Hosting and server logs",
    body: (
      <>
        <p>This website is hosted by Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA. When you open a page, or install a component from werkui.com with the command line, your browser or tool sends technical data to Vercel. This can be:</p>
        <ul>
          <li>your IP address</li>
          <li>the date and time of the request</li>
          <li>the page or file you asked for and the amount of data sent</li>
          <li>browser, operating system and the page you came from</li>
        </ul>
        <p>This data is needed to deliver the website and to keep it stable and secure. The legal basis is our legitimate interest in doing so (Art. 6 (1) (f) GDPR). We do not combine it with other data and do not use it to find out who you are.</p>
        <p>Data can be processed in the USA. Vercel is certified under the EU-U.S. Data Privacy Framework. More in the <a href="https://vercel.com/legal/privacy-policy">privacy policy of Vercel</a>.</p>
      </>
    ),
  },
  {
    id: "analytics",
    title: "Visitor statistics without cookies",
    body: (
      <>
        <p>We use Vercel Web Analytics to see how many people visit WerkUI and which pages they read. It sets no cookies and stores nothing on your device. For each page you open, it records:</p>
        <ul>
          <li>the time, the page and the website you came from</li>
          <li>your country, region and city, worked out from the request</li>
          <li>the type of device, the operating system and the browser</li>
        </ul>
        <p>To count a visitor only once, Vercel makes a hash, a kind of code, from the request. It is discarded after 24 hours and does not follow you to other websites. Your IP address is not saved with the statistics, and we only see totals, not single people.</p>
        <p>The legal basis is our legitimate interest in knowing what is useful on the website (Art. 6 (1) (f) GDPR). You can object at any time, see <a href="#objection">Right to object</a>. More in the <a href="https://vercel.com/docs/analytics/privacy-policy">description by Vercel</a>.</p>
      </>
    ),
  },
  {
    id: "google-analytics",
    title: "Google Analytics",
    body: (
      <>
        <p>If you press Accept in the cookie banner, we also use Google Analytics 4. The provider is Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland. It shows us how visitors find WerkUI, which pages they use and what we should improve. Until you accept, nothing is loaded from Google and nothing is sent to it.</p>
        <p>Google Analytics records:</p>
        <ul>
          <li>the pages you open, when and for how long, and actions such as scrolling, searches, downloads and clicks on links to other websites</li>
          <li>the website or campaign you came from</li>
          <li>your device, operating system, browser, language and screen size</li>
          <li>your approximate location, worked out from your IP address. Google Analytics 4 does not save the IP address</li>
          <li>a random number in the cookie <code>_ga</code> that recognises your browser on your next visit</li>
        </ul>
        <p>The legal basis is your consent (Art. 6 (1) (a) GDPR, and section 25 (1) TDDDG for the cookies). Google can process the data in the USA, also at Google LLC, which is certified under the EU-U.S. Data Privacy Framework.</p>
        <p>The cookies stay for 2 years unless you delete them. Google deletes the data about single visits after 14 months at the latest. Reports with totals stay longer.</p>
        <p>You can take your consent back at any time for the future: press Cookie settings at the end of any page and choose Decline. The measurement then stops and the cookies are deleted. More in the <a href="https://policies.google.com/privacy">privacy policy of Google</a>.</p>
      </>
    ),
  },
  {
    id: "storage",
    title: "Cookies and local storage",
    body: (
      <>
        <p>We only set the cookies of Google Analytics, and only if you accept them. Your browser also remembers your answer and display settings such as light or dark mode, and these are never sent to us. The <Link href="/cookies">cookies page</Link> lists each one.</p>
      </>
    ),
  },
  {
    id: "contact",
    title: "When you contact us",
    body: (
      <>
        <p>If you write us an email or call, we use what you tell us, such as your name, your address and your message, to answer you. The legal basis is Art. 6 (1) (b) GDPR if it is about a contract, and otherwise our legitimate interest in answering (Art. 6 (1) (f) GDPR).</p>
      </>
    ),
  },
  {
    id: "links",
    title: "GitHub, Figma and other links",
    body: (
      <>
        <p>Links to GitHub, Figma, AI tools and other websites are plain links. Nothing is sent to them until you click. After that, their own privacy policies apply. Issues and comments you write on GitHub are public.</p>
      </>
    ),
  },
  {
    id: "duration",
    title: "How long data is kept",
    body: (
      <>
        <p>We keep personal data only as long as we need it for its purpose. We then delete it, unless the law asks us to keep it longer, for example for tax reasons.</p>
      </>
    ),
  },
  {
    id: "rights",
    title: "Your rights",
    body: (
      <>
        <p>Under the GDPR you can at any time ask us:</p>
        <ul>
          <li>which data we have about you, where it comes from and who receives it (Art. 15)</li>
          <li>to correct or delete it (Art. 16 and 17)</li>
          <li>to restrict how we use it (Art. 18)</li>
          <li>to hand it over in a common, machine-readable format (Art. 20)</li>
        </ul>
        <p>If you have given us consent, you can withdraw it at any time for the future. For Google Analytics, use Cookie settings at the end of any page. For anything else, an email to <a href={`mailto:${operator.email}`}>{operator.email}</a> is enough.</p>
      </>
    ),
  },
  {
    id: "objection",
    title: "Right to object",
    body: (
      <>
        <p><strong>Where we use your data because of a legitimate interest (Art. 6 (1) (f) GDPR), you can object at any time for reasons that come from your situation (Art. 21 GDPR).</strong> We then stop, unless we have compelling reasons that outweigh yours or need the data for legal claims.</p>
      </>
    ),
  },
  {
    id: "complaint",
    title: "Right to complain",
    body: (
      <>
        <p>You can complain to a data protection authority, for example where you live or work. The authority for us is the State Commissioner for Data Protection and Freedom of Information Baden-Württemberg, in Stuttgart.</p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes",
    body: (
      <>
        <p>We update this page when the website changes, for example before we add accounts or payments.</p>
      </>
    ),
  },
];

export default function Page() {
  return <LegalPage href="/privacy" title="Privacy policy" intro="WerkUI has no accounts and no advertising. This page explains the little data that is needed to show you the website and to count visits." updated="29 December 2026" sections={sections} />;
}
