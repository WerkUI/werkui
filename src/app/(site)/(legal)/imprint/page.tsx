import type { Metadata } from "next";
import Link from "next/link";
import { Address, Contact, LegalPage, type LegalSection } from "@/components/site/legal-page";
import { operator } from "@/lib/legal";

export const metadata: Metadata = { title: "Imprint", description: "Who runs WerkUI and how to reach us." };

const sections: LegalSection[] = [
  {
    id: "operator",
    title: "Operator",
    body: (
      <>
        <Address />
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <>
        <Contact />
      </>
    ),
  },
  {
    id: "vat",
    title: "VAT",
    body: (
      <>
        <p>VAT ID: {operator.vatId}</p>
      </>
    ),
  },
  {
    id: "links",
    title: "Liability for links",
    body: (
      <>
        <p>This website links to websites of other people, for example GitHub and Figma. We have no influence on what they show, so the provider of each linked page is responsible for it. We checked the linked pages when we added them and saw nothing unlawful.</p>
        <p>We cannot check every linked page all the time without a concrete reason. If we learn that a linked page breaks the law, we remove the link right away.</p>
      </>
    ),
  },
  {
    id: "copyright",
    title: "Copyright",
    body: (
      <>
        <p>The code in the public WerkUI repository is open source under the MIT license. You can use, change and share it as described in the <Link href="/terms">terms of use</Link>.</p>
        <p>Work by other people is used under its own license. If you still find something here that infringes a copyright, please write to us and we will remove it right away.</p>
      </>
    ),
  },
];

export default function Page() {
  return <LegalPage href="/imprint" title="Imprint" intro="Information according to section 5 of the German Digital Services Act (DDG)." updated="29 December 2026" sections={sections} />;
}
