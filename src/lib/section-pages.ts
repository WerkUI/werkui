/**
 * Section components (category "Sections") live under /blocks, on the page of the block they are used for.
 * Keys are pages of src/lib/blocks.ts, values are component slugs. next.config.ts reads this file too, so keep it free of imports.
 */
export const sectionPages: Record<string, string[]> = {
  hero: ["hero-section", "social-proof", "product-hero"],
  features: ["feature-cards", "feature-steps", "feature-tabs", "bento-grid", "connected-cards", "feature-cells"],
  showcase: ["tilted-showcase", "spotlight-carousel", "template-gallery", "foundation-grid", "theme-wall", "preview-marquee", "block-gallery", "token-playground", "card-fan"],
  pricing: ["pricing-cards", "comparison-table", "offer-card", "offer-stack"],
  testimonials: ["testimonials-marquee", "logo-cloud"],
  stats: ["stats-grid"],
  faq: ["faq-accordion"],
  cta: ["cta-section"],
  navigation: ["navbar"],
  footer: ["footer"],
  "sign-in": ["auth-form", "auth-panel"],
};

export const sectionPage = (slug: string) => Object.keys(sectionPages).find((page) => sectionPages[page].includes(slug));

/** Address of a component's page: sections are under /blocks, everything else is in the docs. */
export function componentHref(slug: string) {
  const page = sectionPage(slug);
  return page ? `/blocks/${page}/${slug}` : `/docs/components/${slug}`;
}
