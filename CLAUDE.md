@AGENTS.md

# WerkUI: project guide

## What this is

WerkUI is a **single, standalone open-source component library** for SaaS and agency landing pages. Model it on Magic UI and Kokonut UI: a docs website where each component has a live preview, the code, an install command and props, distributed through the **shadcn registry**. There is no marketplace and no Figma/Framer/Webflow storefront.

- Owner: Malik Ali (senior product designer, Rayvens Tech). Domain: werkui.com. Free repo is public, MIT.
- Positioning (headline decided 2026-12-27): market WerkUI as a **design system**, "Open source design system for SaaS and AI platforms". The home page goes foundations, components, templates.
- Niche: **SaaS and agency landing-page blocks** (heroes, bento grids, pricing, testimonials, FAQ, navbars, footers, CTAs). EdTech is a possible later pack, not now.
- Money, later: **WerkUI Pro**, one big kit of finished pages in the WerkUI design with Orion Pro, Mint Pro and Elegant Pro included, which are also sold alone (owner, 2027-01-02), in a separate private repo under a commercial license. Free templates and components are the marketing. Do not build the paid side until asked.
- Templates are built from the components. When a template needs something missing, build it as a new library component first.

## Design language: one product, one brand (decided 2026-12-13)

WerkUI works like Untitled UI: **one product in one WerkUI brand colour**. Every component, every docs preview, every page of werkui.com and every template (dashboard or landing page) is designed and shown in the **WerkUI brand** (the default tokens in `src/app/globals.css`, light and dark). No screen on the site is designed in another brand's colours.

- Exception (owner, 2026-12-28): the coded Orion keeps the Nebula colours and dark mode of its Figma file. They live in `src/templates/orion/theme.ts`, not in the library. The coded Elegant does the same with Magma (`src/templates/elegant/theme.ts`).
- There are no other brand themes (removed 2026-12-13, in Figma and code). Do not add `registry:theme` items. Exception (owner, 2026-12-27): the Figma library has three Brand modes, Blueprint (the WerkUI blue), Nebula and Magma, and the docs preview toolbar and the home page colour wall offer them with a few more schemes (`src/lib/color-schemes.ts`). Highlighted cards read their gradient from `--highlight-image`. The site, the demos and the templates are designed in the WerkUI brand and start in it; the theme menu in the header lets visitors switch the whole site (owner, 2026-12-27, like radianui.com). Its themes are `siteSchemes` in `color-schemes.ts`, and each one needs its own template screenshots.
- A standalone template that needs its own colours gets them later in its own copy (duplicate the finished WerkUI template, change the token values, swap the logo). Nothing is built or designed per brand.
- Screenshots of the owner's older templates (Orion, Elegant, Shopzy) are a reference for **which screens and components are needed**, never something to copy pixel for pixel or in their colours. Rebuild those screens in the WerkUI design language.
- A real design difference a template needs becomes a variant of the component, never a colour copy. Give each template a few signature layouts so templates do not all look alike.

## How to work (the owner's rules)

1. **Figma library, then code, one component at a time.** Build the component in the WerkUI Figma library (WerkUI Brand mode, auto layout, Desktop and Mobile variants), then in code here, then document it. The owner approves each component before the next. Do not make per-template copies of a component, in Figma or in code.
2. **Follow the existing website design.** Do not redesign the site. Reuse its look: tokens in `src/app/globals.css` (brand blue, orange accent), Geist font, rounded-full pills, bordered `bg-card` cards, dotted preview backdrop, light and dark themes. New pages and chrome should match what is already there.
3. **Components follow the Magic UI / Kokonut UI pattern:** copy-paste source, animated and polished, installed with `npx shadcn@latest add https://www.werkui.com/r/<slug>.json`.
4. Recommend, don't survey. Make sensible choices and say what you chose.
5. Never commit, push or deploy unless explicitly asked. Commits in this repo carry only the owner's name: author and committer Malik Ali, with no co-author, session or "Generated with" lines, in commits and in pull requests (`.claude/settings.json` turns the default lines off). Do not merge Dependabot pull requests: make the same update in an own commit and close them.
6. **The website is built from WerkUI components only** (dogfooding). Do not write custom UI for the site. When a page needs something and no suitable library component exists, STOP and tell the owner what is missing. The owner then gives a Figma design direction, you build it as a new library component first (registry, docs, install test), and only then use it on the site. Site-only chrome that exists today (header, footer, search, install box, docs nav) is legacy; do not add more of it.

## Layout

```
src/registry/werkui/<slug>.tsx            the component (what users install)
src/registry/werkui/examples/<slug>-demo.tsx   the demo shown on the docs page
src/registry/werkui/blocks/<slug>.tsx     ready sections and screens shown at /blocks, built from the components (registry:block)
src/lib/blocks.ts                         the pages at /blocks and the blocks on each; titles, descriptions and components come from registry.json
registry.json                             installable items (deps, css keyframes)
public/r/*.json                           generated by `npm run registry:build`, committed
src/lib/section-pages.ts                  which /blocks page each section component is on (owner, 2026-12-28: category "Sections" is under Blocks, not Components); every section needs a line here
src/lib/components-registry.ts            docs metadata: title, category, props, demo
src/app/(site)/                           site: / and /docs; the pages with the side list (intro, installation, agents, changelog) are in docs/(pages), the components index and components/[slug] have the full width
src/app/(pro)/pro/                        WerkUI Pro, a product page with its own look (owner, 2027-01-02): always dark, white buttons, own header and footer, tokens in its layout.tsx. Shows the bundle, its price, and the owner's services (one designer: malikali.de, a team: rayvens.com) from src/lib/pro-offer.ts
src/app/preview/[slug]/                   one demo on an empty page, shown in the docs preview frame
src/lib/design-tokens.ts                  colour token names and the number of tokens on the home page, read from globals.css
src/lib/figma-library.ts                  Figma node of each component; add a line when its Figma version is drawn
src/components/site/                      site-only chrome (never imported by registry components)
src/templates/                            template pages shown at /templates/<slug>, built only from registry components (metadata: src/lib/templates.ts)
src/lib/templates.ts                      drafts since 2026-12-29 (owner: only Orion and Elegant are final): not listed anywhere, served at /live/<slug> with noindex, their screenshots fill the home page hero
src/lib/figma-files.ts                    free Figma Community files; one with a `template` field gets a gallery card and a page at /templates/<slug>
src/components/site/pro-template-detail.tsx   the page of a paid template at /templates/<slug>-pro (owner, 2027-01-01: Free and Pro are two products with two pages, joined by a Free | Pro switch and a table in template-versions.tsx). Prices are `prices` in figma-files.ts
src/components/site/template-detail.tsx   the page at /templates/<slug>, one layout for every template (owner, 2026-12-28): hero, live preview, screens beside the buttons, code, components
src/templates/orion/                 coded version of the Orion Figma file (owner, 2026-12-28; called Dark Admin until 2027-01-01, its Community page and repo WerkUI/dark-admin keep that name); its routes are in src/app/live/orion and the `orion` block in registry.json installs both, so import components from `@/components/ui/*` there and nothing from the site
src/templates/elegant/                    the same for the Elegant Figma file, with routes in src/app/live/elegant and the `elegant` block
src/templates/mint/theme.ts               the Iris colours of the Mint Figma file. Mint has no code yet (owner, 2027-01-01: Figma first)
public/templates/*-pro-*.webp             pictures of the paid templates, shown from the `pro` field in figma-files.ts; their code and Figma links never go in this repo
scripts/export-template.mjs               writes a coded template as a full Next.js project for its own public repo; see "Where code lives"
src/app/live/                             full-page live previews of the coded templates, without the site header and footer; `[slug]` serves the templates of src/lib/templates.ts, a coded Figma template has its own folder
src/components/site/werkui-logo.tsx       the WerkUI logo (owner, 2026-12-28); its shades come from the primary colour, so it follows the theme. SVG files are in public/brand
scripts/share-images.mjs                  favicon, share image and template share images; run `npm run share:images` after the hero, logo or a template screenshot changes
public/templates/                         their light and dark screenshots; rebuild with `npm run templates:shots` after a template changes. `npm run templates:shots -- --mockups` makes the first view of Elegant in every site theme, for mockups that follow the theme (`TemplateScreen`; owner, 2026-12-30)
```

## Where code lives (decided 2026-12-28)

- **This repo is the only place where free code is written:** the components, the coded templates and the site with their live previews.
- **Each free coded template also has its own public repo**, `WerkUI/<slug>`, for people who want a ready project. It is generated: `npm run template:export -- <slug> <folder>`, then `npm install`, lint, typecheck and build there, commit as Malik Ali and push. Export again after a change to the template or one of its components. Never edit a template repo by hand.
- To add one: `src/templates/<slug>/README.md` (copied to the repo), `coded.repo` in `src/lib/figma-files.ts`, and a registry block with the slug as its name.
- **Pro code never comes into this repo or a public template repo.** It lives in a private repo, and the site shows only a preview.
- The site has no database, login or secret. Keep it that way: accounts and payments for Pro belong in a separate app. Security headers are in `next.config.ts`.

## Component rules

- **Minimal dependencies.** Allowed: `react`, Tailwind v4, `cn` from `@/lib/utils`, `lucide-react`, and `motion` only when animation needs it. Adding anything else needs a stated reason and an entry in `THIRD-PARTY.md`.
- **Self-contained.** A registry component must not import from `src/components/site/` or anything outside `src/registry/werkui/`, `@/lib/utils` and `@/components/ui/*`.
- **Importing another WerkUI component:** use `@/components/ui/<slug>` (where `registry:ui` items install in users' projects), never `@/registry/werkui/...`. `tsconfig.json` maps `@/components/ui/*` to `src/registry/werkui/*` as a fallback so it resolves here. List the other item in `registryDependencies` with its `https://www.werkui.com/r/<slug>.json` URL and in `uses` in `components-registry.ts`. Demos (not shipped) may import from `@/registry/werkui/...`.
- **One component, one brand.** Design and demo every component in the WerkUI brand only (see "Design language"). Never make per-template colour copies. Colour comes only from tokens (`primary`, `chart-1..5`, ...), so every component works in light and dark and a finished template can be re-coloured later by changing token values only. A real design difference becomes a variant or a new component.
- **Theme tokens only.** Use `bg-card`, `text-muted-foreground`, `bg-primary`, `chart-*` and so on, never hard-coded colours, so every component works in light and dark and inherits the user's theme.
- **Props:** extend the root element's props, spread the rest, merge `className` with `cn()`. Document every custom prop in `components-registry.ts`.
- **Accessibility:** semantic elements, visible `focus-visible` styles, respect reduced motion (`motion-reduce:` classes or `useReducedMotion`), no interactive element nested in another (no `<a>` in `<a>`, no `<button>` in `<a>`).
- **Server components by default.** Add `"use client"` only when needed (hooks, motion).
- **Animations** are CSS keyframes defined in `globals.css` (`@theme`) and repeated in `registry.json` so installs get them. Put the token under `cssVars.theme` (e.g. `"animate-marquee": "marquee 40s linear infinite"`) and the keyframes under `css` (`"@keyframes marquee": {...}`). Do NOT put `"@theme inline"` inside `css`: the shadcn CLI fails with `update-css: Unknown word ...`.

## Add a component

1. `src/registry/werkui/<slug>.tsx` and `examples/<slug>-demo.tsx`.
2. Entry in `registry.json` (`dependencies`, `css`, correct `type`: `registry:ui` for primitives, `registry:component` for sections).
3. Entry in `src/lib/components-registry.ts` (slug, title, description, category, file, Demo, props).
4. Add `isNew: true` for fresh components (shows a badge in the docs) and remove it from the release before. The docs page builds the Manual install steps from `registry.json`, so keep `dependencies` and `css` accurate there.
5. Test the install for real, not just the build: in a throwaway shadcn project run `npx shadcn@latest add /path/to/werkui/public/r/<slug>.json`, then check the files, the CSS in `globals.css`, and that `tsc` passes there.
6. `npm run registry:build`, then `npm run lint`, `npm run typecheck`, `npm run build`. Commit `public/r`.
7. Look at it in the browser, in light and dark. **Responsive is required:** check 375, 640, 768, 1024 and 1280 px; nothing may overflow the page or its container (no horizontal page scroll, no clipped content), and layouts must reflow (stack on phones, columns from `sm` up). Prefer intrinsic grids like `grid-cols-[repeat(auto-fit,minmax(min(10rem,100%),1fr))]` with `min-w-0` over fixed widths. The Figma twin needs auto layout and a Mobile variant too.

**Add a block** (owner, 2026-12-28: components have their page, ready blocks have `/blocks`): write `src/registry/werkui/blocks/<slug>.tsx` with a named export and no props that a preview needs, import `registry:ui` items from `@/components/ui/<slug>` and sections from `@/components/<slug>`, add a `registry:block` item with its `registryDependencies` to `registry.json`, and add it to a page in `src/lib/blocks.ts`. A block only arranges components; when it needs a new part, build that as a component first. Sample quotes and numbers get a comment that says so. Then steps 5 to 7 above.

CI (`.github/workflows/ci.yml`) runs lint, type check, a registry-up-to-date check and the build. Keep it green.

## Next.js 16 gotchas (`cacheComponents` is on)

- Read `node_modules/next/dist/docs/` before writing Next.js code. This is not the Next.js in your training data.
- Awaiting `params` must happen inside a `<Suspense>` boundary (see `src/app/(site)/docs/components/[slug]/page.tsx`).
- Uncached `fetch` needs `"use cache"`. Syntax highlighting goes through `src/lib/highlight.ts`, which is cached because shiki reads `Date.now()`; never call `codeToHtml` directly in a page.
- No `not-found.tsx` beside the root layout: Next.js puts it, with header and footer, into the output of every page (that was 40% of each deployment). Unknown addresses use `src/app/global-not-found.tsx` (flag `globalNotFound`), the others `(site)/not-found.tsx` and `live/not-found.tsx`.
- Do not export `dynamicParams`. Do not call `Date.now()` or `Math.random()` in server render.
- Read files with statically scoped paths, e.g. `path.join(process.cwd(), "src", "registry", "werkui", name)`.

## Testing in the browser

- Dev server: `preview_start` with `werkui` (port 3001, configured in the parent folder's `.claude/launch.json`).
- If the browser pane is hidden, animations do not run and `motion` elements stay at `opacity: 0`. That is not a bug. Force them visible with a script to check layout.
- Check the console for hydration errors after changing any page.

## Dependencies and licenses

Everything here is open source (see `THIRD-PARTY.md`). Keep the dependency footprint small, keep `package-lock.json` committed, and do not use "shadcn" in WerkUI's name or branding. "Works with the shadcn CLI" is fine.

## Roadmap

First paid product: the WerkUI dashboard template, built in the WerkUI brand and released later as Orion Pro (its own colours go into that template's copy, not into the library). The owner's older Figma kits (Orion Toia32mtzRGXb9nkkuWjXB, Shopzy Ii4TBkoG5IDPaKY59QgoGK, Elegant FRsKFOgDgn4W0q7EPcNm4k) are screen references only. Dashboard components built so far: stat-card, bar-chart-card, sidebar, page-header, select, avatar, metric-card, area-chart-card, sparkline-card, gauge-chart-card, progress-list, data-table, list-card, world-map-card. A chart library (recharts) needs a THIRD-PARTY.md entry.
Built: stat-card, navbar, pricing-cards, testimonials-marquee, hero-section (centered + split), bento-grid, marquee, shimmer-button, announcement-banner, gradient-text, number-ticker, section-header, word-rotate, tilted-showcase, stats-grid, feature-cards, logo-cloud, faq-accordion, cta-section, gradient-panel, grid-frame, selection-text, template-gallery, feature-tabs, feature-steps, comparison-table, token-swatches, footer, foundation-grid, card-bridge, connected-cards, spotlight-carousel, ai-prompt-hero, insight-card, open-in-ai, preview-frame, brand-logos, social-proof, donut-chart-card, kpi-card, highlight-bar-chart-card, range-chart-card, goal-gauge-card, balance-card, segmented-control, auth-form, product-hero, image-gallery, offer-card, preview-marquee, icon-link, preview-window, tab-links, block-gallery, topbar, pagination, profile-card, modal, input, auth-panel, flicker-grid, cookie-consent, replay, token-playground, feature-cells, prompt-to-ui, terminal, demo-cursor, shade-scale, device-mockup, ai-loader, logo-hub, build-flow, card-fan, offer-stack, theme-bar (used by Theme Wall and by "Try it here" on the template pages; its corners and fonts are in `src/lib/theme-choices.ts`). The landing page and /templates (2026-12-25) take layout ideas from calendly.com, toggl.com and reddevs.com, in WerkUI colours.
Base components (owner, 2026-12-30, coded from the Figma library before his Figma review; when he changes one there, change it here too): button, badge, tag, filter-chip, separator, spinner, skeleton, kbd, textarea, checkbox, radio-group (cards variant = Choice Card), switch, select-menu, combobox (with MultiSelect), dropdown-menu, calendar, date-picker (with DateRangePicker), slider, number-input, file-uploader, tabs, tooltip, popover, drawer, progress, progress-steps. They are the group "Base" in the docs. `@/components/ui/button`, `badge` and `tabs` are older versions for the site only, so a registry component must not import those three. Write `data-[selected]:` and not `data-selected:`, because the CSS of shadcn redefines that variant.
Home page order (owner, 2026-12-30, ideas from radianui.com and untitledui.com): hero, numbers, tokens to page, theme wall with the theme file, feature cells, templates, questions, CTA. Every section opens with a stacked `SectionHeader` (no `layout="inline"`) in weight 650, between semibold and the bold hero (owner, 2026-12-30). It stands on the left where the content starts on the left (tokens to page, the AI section, questions) and in the centre above centred content (numbers, theme wall, templates, CTA). The token card shows three contrasting colours (blue, orange, teal) with their shades 50 to 900 (Shade Scale, owner, 2026-12-30), and there is no serif. The corner choices of the theme wall are WerkUI, Microsoft (cards 8px, Fluent 2), Google (12px, Material 3) and Apple (about 26px, no official number) (owner, 2026-12-30). The tools under the numbers are a Logo Cloud strip; the connected version (Logo Hub) is on /docs/agents (owner, 2026-12-30). The theme wall stands on white with dots and has colours, corners and fonts in one small round bar of dots (owner picked it from four designs, 2026-12-30). The big "werk" in the footer uses only shades of blue, no black, and the CTA a light gradient without pixels. The owner likes "From tokens to a finished page", "See WerkUI in your colour" and the templates slider: leave them as they are. Mockups of a template use `Device Mockup` with `template.mockup` of `figma-files.ts` (first view at 1440x1080 and 390x844), which never leaves an empty strip.
Next: animated-beam or similar background effect.

## Website

Modelled on magicui.design: header (no announcement bar above it, owner 2026-12-27) with four menus (Components, UI Blocks, Templates, Resources; UI Blocks since 2026-12-28, always written with "UI" in front (owner, 2026-12-29), a dropdown with its main categories; Docs is inside Resources; Pricing is only behind "Get Pro", owner 2026-12-29) and icons for search (⌘K), GitHub, Figma and the colour themes (palette icon) and, as its own button, light and dark (sun icon; owner, 2026-12-30), a "Get Pro" button to `/pro` (owner, 2027-01-02; `/pricing` redirects there. All components and UI Blocks are free, Pro is the finished pages and products), a docs area with a left sidebar, breadcrumb with previous/next, the Figma icon in the header (the free file is linked only there and in the footer, owner 2026-12-29), Preview/Code tabs with an "Open with" button, a preview toolbar (colour scheme, screen size, light/dark, replay, full screen), CLI/Manual install tabs, Usage, Props, and an "On this page" list. `/docs/agents`, `/llms.txt` and the `@werkui` registry namespace make the library usable by AI coding agents; `llms.txt`, the sitemap and the docs groups are generated from `components-registry.ts`, so new components appear there on their own. The width of the site is one variable, `--page-width` in `site-shell.tsx` (1400px, 2026-12-27); Navbar, Footer and Grid Frame read it and fall back to 72rem. Add an entry to `src/lib/changelog.ts` when something goes live: it feeds `/docs/changelog` and the card in the Resources menu. Old `/components` URLs redirect to `/docs/components`. The whole site, including every preview and template showcase, uses the WerkUI brand (see "Design language"). The legal pages (`/imprint`, `/privacy`, `/cookies`, `/terms`, listed in `src/lib/legal.ts`) describe what the site does with data: update them in the same pull request as any new tool, account or form. Visits are counted in two ways (owner, 2026-12-29), neither of them in the preview frames: Vercel Web Analytics without cookies (`<Analytics />` in `src/app/(site)/layout.tsx`), and Google Analytics only after "Accept" in the cookie banner and only on www.werkui.com (`src/components/site/site-consent.tsx`, `src/lib/google-analytics.ts`, answer in `src/lib/consent.ts`). Never load a Google script before consent, never add the GTM container as well, and send no page views by hand: enhanced measurement counts page changes. The landing page must not show invented testimonials, logos or numbers as if they were real.

## Deployment

- Live at https://www.werkui.com (the apex `werkui.com` 308-redirects to `www`, so install URLs and `site.url` use `www`). Hosted on Vercel, deployed from `main` of `github.com/WerkUI/werkui`.
- `vercel.json` (`{ "framework": "nextjs" }`) must stay: the Vercel project relies on it, and without it the deploy serves only static files and every page 404s.
- After a deploy, check `/`, `/docs/components/<slug>`, `/r/<slug>.json`, and run a real `shadcn add https://www.werkui.com/r/<slug>.json` in a throwaway project.
