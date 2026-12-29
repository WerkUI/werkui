import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/site/legal-page";
import { operator } from "@/lib/legal";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of use", description: "What you can do with WerkUI components, UI blocks and templates." };

const sections: LegalSection[] = [
  {
    id: "license",
    title: "Code",
    body: (
      <>
        <p>The components, UI blocks and templates in the <a href={site.github}>public WerkUI repository</a> are open source under the <a href={`${site.github}/blob/main/LICENSE`}>MIT license</a>. You can use, change and share them for free, in personal, commercial and client projects. Keep the copyright and license notice with the code.</p>
      </>
    ),
  },
  {
    id: "figma",
    title: "Figma files",
    body: (
      <>
        <p>Files on Figma Community come with the license that is shown on their page there.</p>
      </>
    ),
  },
  {
    id: "others",
    title: "Work by other people",
    body: (
      <>
        <p>WerkUI uses open source packages with their own licenses, listed in <a href={`${site.github}/blob/main/THIRD-PARTY.md`}>THIRD-PARTY.md</a>. Logos and names of other companies belong to their owners. The people, reviews and numbers inside demos and templates are samples, so replace them before you publish.</p>
      </>
    ),
  },
  {
    id: "brand",
    title: "Name and logo",
    body: (
      <>
        <p>The MIT license covers the code, not the WerkUI name and logo. You are welcome to say that something is built with WerkUI. Please do not present your own product as WerkUI.</p>
      </>
    ),
  },
  {
    id: "liability",
    title: "Warranty and liability",
    body: (
      <>
        <p>The code is provided as it is, without a warranty, as the MIT license says. Please test it before you use it in your product.</p>
        <p>Where the law does not allow liability to be excluded, for example for intent, gross negligence or injury to life, body or health, it stays as the law says.</p>
      </>
    ),
  },
  {
    id: "law",
    title: "Law",
    body: (
      <>
        <p>German law applies. If you are a consumer, the protection of the law of the country you live in stays in place.</p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Questions",
    body: (
      <>
        <p>Write to <a href={`mailto:${operator.email}`}>{operator.email}</a>.</p>
      </>
    ),
  },
];

export default function Page() {
  return <LegalPage href="/terms" title="Terms of use" intro="In short: the code is free, also for client work. Keep the license notice and check that it fits your project." updated="29 December 2026" sections={sections} />;
}
