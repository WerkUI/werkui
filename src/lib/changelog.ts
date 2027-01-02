export type ChangelogEntry = {
  /** ISO day the change went live. */
  date: string;
  title: string;
  /** One line, also shown in the header menu for the newest entry. */
  summary: string;
  changes: string[];
  /** Slugs of components that arrived with it. */
  components?: string[];
};

// Newest first. The first entry is the featured card in the Resources menu.
export const changelog: ChangelogEntry[] = [
  {
    date: "2027-01-02",
    title: "One page for WerkUI Pro",
    summary: "Components stay free, Pro is the finished pages.",
    changes: [
      "The Get Pro button opens a page with a look of its own: everything in the kit, the planned price, and the option to have it done for you. Pro is not on sale yet.",
      "All components and UI Blocks are free. WerkUI Pro is one kit of finished pages, with Orion Pro, Mint Pro and Elegant Pro included. Each of the three can also be bought alone.",
      "Card Fan is a hand of cards that opens when it comes into view. Offer Stack lists a bundle with single prices and one price for all of it.",
      "Orion Pro, Mint Pro and Elegant Pro show larger pictures of their screens.",
    ],
    components: ["card-fan", "offer-stack"],
  },
  {
    date: "2027-01-01",
    title: "Mint is new, and a first look at Pro",
    summary: "Ten free SaaS screens, and three Pro templates on their way.",
    changes: [
      "Mint is designed again from the ground up: dashboard, analytics, an AI assistant, orders, a board and a calendar, in light and dark.",
      "Orion Pro, Mint Pro and Elegant Pro have their own pages, with every screen on desktop, tablet and phone. They are not on sale yet. A switch on each page goes between Free and Pro, and a table shows the difference.",
      "Dark Admin is now called Orion and has its own logo, in Figma and in the code. Old links still work.",
      "Kanban Board holds cards in columns. Drag them, or move them with a button on phones and with the keyboard.",
      "Event Calendar shows a month with events that can take several days.",
    ],
    components: ["kanban-board", "event-calendar"],
  },
  {
    date: "2026-12-30",
    title: "Base components",
    summary: "26 new parts for forms, menus, dates and feedback.",
    changes: [
      "Buttons, badges, tags, checkboxes, radios, switches and every other part a screen starts with, each with its hover, focus, error and disabled state.",
      "Calendar, Date Picker and Date Range Picker work without a date library and can be used with the keyboard alone.",
      "Combobox and Multi Select filter long lists while you type. Popover, Tooltip, Dropdown Menu and Drawer keep the focus where it belongs.",
      "Input has three sizes, an icon and text boxes before and after the field. Avatar has a smaller size and a version with a name.",
    ],
    components: ["badge", "button", "tag", "filter-chip", "separator", "spinner", "skeleton", "kbd", "textarea", "checkbox", "radio-group", "switch", "select-menu", "combobox", "dropdown-menu", "calendar", "date-picker", "slider", "number-input", "file-uploader", "tabs", "tooltip", "popover", "drawer", "progress", "progress-steps"],
  },
  {
    date: "2026-12-30",
    title: "A new home page",
    summary: "Eleven new components, and a landing page built with them.",
    changes: [
      "Token Playground shows a theme file next to your components and rewrites it as you pick a colour, corner or font.",
      "Prompt to UI types a request and builds the page piece by piece. Terminal types a command and prints its output.",
      "Demo Cursor clicks through your components by itself. Feature Cells joins previews with thin lines.",
      "Brand Logos has eight more logos: Next.js, Tailwind CSS, TypeScript, Motion, shadcn, Vite, ChatGPT and Perplexity.",
      "Stats Grid has a cards variant, Logo Cloud can show colours, Token Swatches has a compact view and Section Header an inline layout.",
      "Shade Scale shows your theme colours from light to dark, and Device Mockup puts a desktop screen and a phone in one frame.",
      "Block Gallery and Preview Window have a lighter gradient, and Selection Text can end its drag at the top.",
      "Theme Wall has a small bar of round colour buttons, corners and fonts, and can show the theme file beside your components with a button that copies the theme.",
      "Every template can be tried in your brand: a bar above its live preview changes the colour, corners and font. The bar is a component too, Theme Bar.",
      "Build Flow shows small parts running into your logo and coming out as a finished page.",
      "CTA Section can show a picture beside the text, for example a Device Mockup.",
      "Comparison Table has a raised variant, with your column on a card in front of an open table.",
      "AI Loader shows an AI at work: dots, a shining line of text, the steps of an agent or a skeleton.",
      "Flicker Grid has accent colours that come and go, CTA Section has a backdrop, and Spotlight Carousel fills its row with fewer than five items.",
      "Colour themes and light or dark are now two buttons in the header, and Theme Menu comes with the separate Theme Mode Button.",
      "Logo Hub joins the tools you work with to your product by lines with a moving light. Logo Cloud has a strip variant.",
      "Number Ticker keeps the width of the final number while it counts, so the text beside it stands still.",
      "The home page and the footer are new, and the numbers on the home page are counted from the code.",
    ],
    components: ["token-playground", "prompt-to-ui", "terminal", "demo-cursor", "feature-cells", "shade-scale", "device-mockup", "ai-loader", "logo-hub", "theme-bar", "build-flow"],
  },
  {
    date: "2026-12-29",
    title: "Charts that draw themselves",
    summary: "Bars grow, lines draw and rings fill when they appear.",
    changes: [
      "Bar Chart, Area Chart, Gauge Chart, Sparkline, Progress List, Stat Card and Insight Card now have an entrance animation. It is plain CSS and stays off for people who prefer reduced motion.",
      "Replay starts these animations when they scroll into view, and can repeat them.",
      "The hero and the colour wall on the home page are alive: a prompt types itself, orders come in and charts are drawn.",
      "The large WerkUI at the end of every page is cut at the bottom edge.",
    ],
    components: ["replay"],
  },
  {
    date: "2026-12-29",
    title: "Cookie Consent",
    summary: "A small consent card with two equal buttons.",
    changes: [
      "Cookie Consent asks at the bottom of the page without blocking it. You decide what happens after the answer.",
      "WerkUI uses it to ask before Google Analytics starts. Change your answer at any time with Cookie settings in the footer.",
    ],
    components: ["cookie-consent"],
  },
  {
    date: "2026-12-29",
    title: "Flicker Grid",
    summary: "Squares that flicker, as a background or in the shape of your logo.",
    changes: ["Flicker Grid fills a section with flickering squares, or draws a word or a logo with them. The large WerkUI at the end of every page is made with it."],
    components: ["flicker-grid"],
  },
  {
    date: "2026-12-28",
    title: "Elegant, a free shop dashboard",
    summary: "Six pages in light and dark, for Figma and React.",
    changes: [
      "Elegant has a dashboard, sales, customers and three account pages. Take the Figma file, the full Next.js project or one install command.",
      "Six new components: Topbar, Pagination, Profile Card, Modal, Input and Auth Panel.",
      "Sidebar has a floating version. Data Table has a tinted header and can mark the open row. Avatar has a larger size and a neutral tone.",
    ],
    components: ["topbar", "pagination", "profile-card", "modal", "input", "auth-panel"],
  },
  {
    date: "2026-12-28",
    title: "New component pages",
    summary: "Every component on one page, and a wide preview for each.",
    changes: [
      "The components page shows a live preview of every component, grouped by AI, dashboard, text, buttons and layout.",
      "The page of a component has a preview as wide as the site, tabs to its neighbours and a row of more components.",
      "Block Gallery and Preview Window can show single components without a window around them.",
    ],
  },
  {
    date: "2026-12-28",
    title: "New UI Blocks page",
    summary: "Search the UI blocks, open a kind and see every design in full size.",
    changes: [
      "The UI Blocks page shows every block as a live preview, grouped by landing page, sign in, dashboard and AI chat, with search and a filter.",
      "Every kind of block has a page with large previews and tabs to move to the next kind.",
      "Three new components: Block Gallery, Preview Window and Tab Links.",
    ],
    components: ["block-gallery", "preview-window", "tab-links"],
  },
  {
    date: "2026-12-28",
    title: "New template pages",
    summary: "Try a template, see its screens and take the code.",
    changes: [
      "Every template page opens with one Live preview button. GitHub and Figma are one click away when the template has them.",
      "You can try each template on the page in different colours and screen sizes, in light and dark.",
      "Five new components: Product Hero, Image Gallery, Offer Card, Preview Marquee and Icon Link.",
      "Preview Frame has a height limit for phones.",
    ],
    components: ["product-hero", "image-gallery", "offer-card", "preview-marquee", "icon-link"],
  },
  {
    date: "2026-12-28",
    title: "Live previews for every template",
    summary: "Open any template as a full page.",
    changes: [
      "Every card on the templates page has a Live preview button that opens the template as a full page.",
      "Cards have a new layout with a soft gradient in the colours of the template, and icons show if it comes for Figma or React.",
      "Template Gallery has new options for platforms, a live link and your own background. Gradient Panel has a soft version, and Brand Logos has React.",
    ],
  },
  {
    date: "2026-12-28",
    title: "UI Blocks",
    summary: "30 ready sections and screens to copy.",
    changes: [
      "A UI Blocks page with ready sections and screens for websites, sign in, dashboards and AI products.",
      "Every block has a live preview, its code and one install command that also brings its components.",
      "Section components such as Hero Section and Pricing Cards moved from Components to UI Blocks. Old links still work.",
      "Bento Grid links no longer cover the text on phones.",
    ],
  },
  {
    date: "2026-12-28",
    title: "Dark Admin for Figma and React",
    summary: "A free dashboard template with a live preview.",
    changes: [
      "Dark Admin, a free Figma template: dashboards, sign up and sign in, in dark and light, for desktop, tablet and mobile.",
      "The same template in React: six linked pages with a live preview, installed with one command.",
      "Eight new components: four chart cards, KPI and balance cards, a segmented control and a sign-in form.",
      "Area Chart Card and Bar Chart Card can show a finding, and Metric Card has a layout with a large icon.",
    ],
    components: ["donut-chart-card", "kpi-card", "highlight-bar-chart-card", "range-chart-card", "goal-gauge-card", "balance-card", "segmented-control", "auth-form"],
  },
  {
    date: "2026-12-27",
    title: "Blueprint, Nebula and Magma",
    summary: "Three colour themes, and a wall to try them on.",
    changes: [
      "A theme menu in the header that changes the colours of the whole site and switches light and dark.",
      "Three named themes on the home page and in the preview of every component.",
      "A colour wall on the home page, where you can also try your own brand colour.",
      "Metric Card can be highlighted, and rows in Progress List can have their own colour.",
      "A shorter header menu with search, GitHub and the free Figma file as icons, this changelog, and a wider page.",
    ],
    components: ["theme-menu", "social-proof", "theme-wall", "list-card", "world-map-card"],
  },
  {
    date: "2026-12-26",
    title: "Components for AI products",
    summary: "A prompt box, a model selector and a hero visitors can try.",
    changes: [
      "The first AI components, in a category of their own.",
      "A preview toolbar with colour schemes, screen sizes, light and dark, and full screen.",
      "An Open with button that hands a component to Claude, Codex and other agents.",
      "A setup guide for AI agents, llms.txt and a pricing page with a library comparison.",
    ],
    components: ["prompt-input", "model-selector", "prompt-suggestions", "ai-prompt-hero", "insight-card", "open-in-ai", "brand-logos", "preview-frame"],
  },
  {
    date: "2026-12-25",
    title: "Templates",
    summary: "Six template previews built only from WerkUI components.",
    changes: ["A templates page with landing pages and dashboards.", "A new home page that starts with the foundations."],
    components: ["gradient-panel", "grid-frame", "selection-text", "template-gallery", "feature-tabs", "feature-steps", "comparison-table", "token-swatches", "footer", "foundation-grid", "card-bridge", "connected-cards", "spotlight-carousel"],
  },
  {
    date: "2026-12-17",
    title: "Landing page sections",
    summary: "More sections for the page that sells your product.",
    changes: ["Section components for landing pages.", "Number Ticker counts up and respects reduced motion."],
    components: ["tilted-showcase", "word-rotate", "section-header", "stats-grid", "feature-cards", "logo-cloud", "faq-accordion", "cta-section", "number-ticker"],
  },
  {
    date: "2026-12-11",
    title: "Dashboard components",
    summary: "The parts of a complete dashboard.",
    changes: ["Charts, tables, navigation and page headers for dashboards.", "Every component reflows from desktop to phone."],
    components: ["area-chart-card", "metric-card", "gauge-chart-card", "sparkline-card", "progress-list", "data-table", "sidebar", "page-header", "select", "avatar"],
  },
  {
    date: "2026-11-27",
    title: "WerkUI opens as a component library",
    summary: "Free, open source and installed with one command.",
    changes: ["The first components, installed with the shadcn CLI.", "Bar Chart Card and Stat Card, the first dashboard components."],
    components: ["bar-chart-card", "stat-card"],
  },
];

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
