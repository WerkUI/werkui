/** Opens an email to the owner. There is no form and no list on the site. */
export const launchMail = `mailto:hello@malikali.de?subject=${encodeURIComponent("Tell me when WerkUI Pro is out")}`;

/** The owner's fixed-price services, as shown on malikali.de on 2027-01-02. Change them here when they change there. */
export const services = [
  {
    name: "UX audit",
    description: "Know exactly what to fix first.",
    price: "€490",
    priceNote: "Ready in 3 working days",
    href: "https://malikali.de/ux-audit",
    cta: "Get my audit",
    features: ["A ranked list of fixes", "Every problem marked on your own screens", "Checked for accessibility too"],
  },
  {
    name: "Product redesign",
    description: "Turn more trials into paying customers.",
    price: "From €690",
    priceNote: "5 to 7 working days per result",
    href: "https://malikali.de/redesign",
    cta: "Get my redesign",
    features: ["Pick one result, or all four for €3,490", "Desktop and mobile, as a clickable prototype", "Late? You get your money back"],
  },
  {
    name: "Design system",
    description: "One language in Figma and in React.",
    price: "€5,990",
    priceNote: "Ready in 10 working days",
    href: "https://malikali.de/design-system",
    cta: "Get my design system",
    features: ["A Figma library and the React parts", "Rules for every part, with a video", "Late? You get your money back"],
  },
];
