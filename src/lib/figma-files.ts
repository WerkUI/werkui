import { Bot, Building2, Coins, FlaskConical, KeyRound, Layers, Megaphone, Package, Palette, Users, Wallet, Workflow, type LucideIcon } from "lucide-react";
import { nebula } from "@/templates/orion/theme";
import { magma } from "@/templates/elegant/theme";
import { iris } from "@/templates/mint/theme";

const { "--chart-1": purple, "--chart-2": cyan, "--chart-4": violet } = nebula.dark;
const nebulaMesh = `radial-gradient(ellipse at 0% 100%, ${cyan}, transparent 62%), radial-gradient(ellipse at 100% 0%, ${purple}, transparent 60%), linear-gradient(color-mix(in oklab, ${violet} 55%, var(--card)), ${violet})`;

const { "--chart-1": orange, "--chart-4": peach } = magma.light;
const magmaMesh = `radial-gradient(ellipse at 0% 100%, ${orange}, transparent 62%), radial-gradient(ellipse at 100% 0%, ${peach}, transparent 60%), linear-gradient(color-mix(in oklab, ${peach} 55%, var(--card)), ${peach})`;

const { "--chart-3": indigo, "--chart-4": lilac, "--primary": irisViolet } = iris.light;
const irisMesh = `radial-gradient(ellipse at 0% 100%, ${indigo}, transparent 62%), radial-gradient(ellipse at 100% 0%, ${lilac}, transparent 60%), linear-gradient(color-mix(in oklab, ${irisViolet} 55%, var(--card)), ${irisViolet})`;

export type FigmaScreen = { title: string; description: string; src: string; width: number; height: number };

/** Planned prices in dollars, each a single payment. Nothing is on sale yet. */
export const prices = { dashboard: 79, allAccess: 149 };

/** The paid version of a template. Only pictures of it live here, never its code. */
export type ProTemplate = {
  title: string;
  /** Screens that the free file does not have. */
  count: number;
  /** All its screens, with the free ones. */
  total: number;
  description: string;
  /** What the free and the paid version cover, for the comparison table. */
  covers: [free: string, pro: string];
  tour: { src: string; width: number; height: number };
  /** 4:3 picture on the gallery card. Light and dark covers take turns in the gallery. */
  cover: { src: string; width: number; height: number };
  screens: Omit<FigmaScreen, "description">[];
  /** Large 4:3 pictures with a headline in them, in two columns under the slider, light and dark like a chessboard. */
  mockups?: Omit<FigmaScreen, "description">[];
  features: { icon: LucideIcon; title: string; description: string }[];
};

export type FigmaFile = {
  title: string;
  description: string;
  href: string;
  users: number;
  /** Set for files that have their own page at /templates/<slug> and a card in the gallery. */
  template?: {
    slug: string;
    title: string;
    /** How many different screens the file has, counting each screen size but not the light copies. */
    count: number;
    /** Said under the number of screens when sizes are not counted on their own. */
    countNote?: string;
    /** The start page, in the hero of the template page and on the home page. */
    card: { src: string; width: number; height: number };
    /** Three pages below each other, in the live preview and on other pages (npm run templates:shots -- --tours). */
    tour: { src: string; width: number; height: number };
    /** 4:3 picture on the gallery card, light where the one of the paid version is dark. */
    cover: { src: string; width: number; height: number };
    /** First view of the live template on a desktop and a phone, for mockups. */
    mockup: Record<"desktop" | "mobile", { src: string; width: number; height: number }>;
    /** CSS gradient in the colours of the design, behind that screenshot. */
    background: string;
    /** Pictures on the page. The first one is large. */
    screens: FigmaScreen[];
    /** Set when the coded version exists: address of the live preview, name of the registry block, colours and mode the preview starts in, and the public repository with the full project. */
    coded?: { live: string; block: string; look: { scheme: string; dark: boolean }; repo?: string };
    /** Slugs of the library components that also exist in code. */
    uses: string[];
    /** The paid version: a second card in the gallery and its own page at /templates/<slug>-pro. */
    pro?: ProTemplate;
  };
};

const cover = (slug: string) => ({ src: `/templates/${slug}-cover.webp`, width: 1600, height: 1200 });

const mockup = (slug: string) => ({
  desktop: { src: `/templates/${slug}-screen-desktop.webp`, width: 2160, height: 1620 },
  mobile: { src: `/templates/${slug}-screen-mobile.webp`, width: 780, height: 1688 },
});

/** The pictures of a Pro template: its two mockups, then the screens. */
const proScreens = (slug: string, screens: [title: string, file: string][]) => [
  { title: "Every screen size", src: `/templates/${slug}-pro-sizes.webp`, width: 1600, height: 900 },
  { title: "On the phone", src: `/templates/${slug}-pro-three-phones.webp`, width: 1600, height: 900 },
  ...screens.map(([title, file]) => ({ title, src: `/templates/${slug}-pro-${file}.webp`, width: 1920, height: 1080 })),
];

const proMockups = (slug: string, mockups: [title: string, file: string][]) =>
  mockups.map(([title, file]) => ({ title, src: `/templates/${slug}-pro-mockup-${file}.webp`, width: 1600, height: 1200 }));

// Counts as shown on Figma Community on 2026-12-26. Update them by hand now and then.
export const figmaFiles: FigmaFile[] = [
  {
    title: "Free Dark Admin Dashboards",
    description: "Dashboard and sign-in screens in dark and light, for desktop, tablet and mobile.",
    href: "https://www.figma.com/community/file/1325597018063319916/free-dark-admin-dashboards",
    users: 65700,
    template: {
      slug: "orion",
      title: "Orion",
      count: 15,
      card: { src: "/templates/orion-analytics.webp", width: 1920, height: 2113 },
      tour: { src: "/templates/orion-tour.webp", width: 1440, height: 4294 },
      mockup: mockup("orion"),
      cover: cover("orion"),
      background: nebulaMesh,
      screens: [
        { title: "Analytics", description: "Visitors, traffic sources, busiest hours and a monthly goal.", src: "/templates/orion-mockup-analytics.webp", width: 1920, height: 1080 },
        { title: "Sales", description: "Bookings, transactions, recent orders and earnings.", src: "/templates/orion-mockup-sales.webp", width: 1920, height: 1080 },
        { title: "E-commerce", description: "Revenue, customers, stock and best sellers.", src: "/templates/orion-mockup-ecommerce.webp", width: 1920, height: 1080 },
        { title: "Sign up and sign in", description: "A form with social sign-in next to a preview of the product.", src: "/templates/orion-mockup-sign-up.webp", width: 1920, height: 1080 },
        { title: "Desktop, tablet and mobile", description: "Every screen has its own layout for 1440, 768 and 375 px.", src: "/templates/orion-mockup-responsive.webp", width: 1920, height: 1080 },
        { title: "Light mode", description: "Every screen also comes in light, switched by one variable mode.", src: "/templates/orion-mockup-light.webp", width: 1920, height: 1080 },
        { title: "Dark and light", description: "The same components and layout in both modes.", src: "/templates/orion-mockup-dark-light.webp", width: 1920, height: 1080 },
      ],
      coded: { live: "/live/orion", block: "orion", look: { scheme: "nebula", dark: true }, repo: "https://github.com/WerkUI/dark-admin" },
      uses: ["sidebar", "page-header", "segmented-control", "kpi-card", "insight-card", "area-chart-card", "donut-chart-card", "highlight-bar-chart-card", "goal-gauge-card", "progress-list", "list-card", "metric-card", "range-chart-card", "data-table", "gauge-chart-card", "balance-card", "stat-card", "bar-chart-card", "auth-form"],
      pro: {
        title: "Orion Pro",
        count: 13,
        total: 18,
        covers: ["Analytics, sales, e-commerce and sign-in", "Agents, tests, customers, usage and team as well"],
        description: "A whole admin for an AI product: agents, tests, customers and usage.",
        tour: { src: "/templates/orion-pro-tour.webp", width: 1296, height: 3031 },
        cover: { src: "/templates/orion-pro-mockup-hero.webp", width: 1600, height: 1200 },
        screens: proScreens("orion", [["Home", "home"], ["Usage and team", "usage"], ["Sign in", "welcome-back"], ["Assistant", "assistant"], ["Agent run", "run"], ["Agent builder", "builder"], ["Tests", "tests"], ["Customers", "customers"]]),
        mockups: proMockups("orion", [["AI admin dashboard UI kit", "hero"], ["Everything in one file", "in-the-file"], ["Tests", "test-scores"], ["Assistant", "assistant"], ["Every step of a run", "run"], ["Customers", "customers"], ["Dark and light", "dark-light"], ["Agent builder", "builder"], ["On the phone", "phone"], ["Every screen you need", "every-screen"]]),
        features: [
          { icon: Workflow, title: "Agents", description: "Builder, every step of a run, and what an agent may do" },
          { icon: FlaskConical, title: "Tests", description: "Compare versions before one goes live" },
          { icon: Coins, title: "Usage", description: "Spend by model, team and budget" },
          { icon: Users, title: "Customers and team", description: "Health, renewals, requests and roles" },
          { icon: Layers, title: "Everything in Free", description: "18 screens in all, each on desktop, tablet and phone" },
        ],
      },
    },
  },
  {
    title: "Free Admin Dashboard UI Kit",
    description: "Ten screens for a SaaS product in light and dark: dashboard, analytics, AI assistant, orders, board and calendar.",
    href: "https://www.figma.com/community/file/1244293267600418871/free-admin-dashboard-ui-kit",
    users: 18200,
    template: {
      slug: "mint",
      title: "Mint",
      count: 10,
      countNote: "Dashboard, analytics, assistant, orders and more",
      card: { src: "/templates/mint-dashboard.webp", width: 1296, height: 980 },
      tour: { src: "/templates/mint-tour.webp", width: 1296, height: 2764 },
      mockup: mockup("mint"),
      cover: cover("mint-free"),
      background: irisMesh,
      screens: [
        { title: "Dashboard", description: "Active users by hour, earnings, four key numbers and sales against a goal.", src: "/templates/mint-mockup-dashboard.webp", width: 1920, height: 1080 },
        { title: "Assistant", description: "Ask about your numbers and get a chart back.", src: "/templates/mint-mockup-assistant.webp", width: 1920, height: 1080 },
        { title: "Analytics", description: "Where visitors come from and what they do.", src: "/templates/mint-mockup-analytics.webp", width: 1920, height: 1080 },
        { title: "Board", description: "Tasks in columns, with the people who work on them.", src: "/templates/mint-mockup-board.webp", width: 1920, height: 1080 },
        { title: "Orders and calendar", description: "The same components in light and dark.", src: "/templates/mint-mockup-dark-light.webp", width: 1920, height: 1080 },
        { title: "Desktop, tablet and mobile", description: "Every screen has its own layout for 1440, 768 and 375 px.", src: "/templates/mint-mockup-responsive.webp", width: 1920, height: 1080 },
        { title: "Dark mode", description: "Every screen also comes in dark, switched by one variable mode.", src: "/templates/mint-mockup-dark-mode.webp", width: 1920, height: 1080 },
        { title: "Sign in", description: "A form next to a picture of the product.", src: "/templates/mint-mockup-sign-in.webp", width: 1920, height: 1080 },
      ],
      uses: ["area-chart-card", "auth-form", "avatar", "balance-card", "brand-logos", "button", "data-table", "event-calendar", "gradient-panel", "highlight-bar-chart-card", "input", "kanban-board", "kpi-card", "list-card", "modal", "pagination", "profile-card", "progress-steps", "segmented-control", "select", "sidebar", "theme-menu", "topbar"],
      pro: {
        title: "Mint Pro",
        count: 27,
        total: 37,
        covers: ["Dashboard, analytics, assistant, orders and calendar", "Agents, subscriptions, billing and developer screens as well"],
        description: "The same components and variables, for a whole SaaS and AI product.",
        tour: { src: "/templates/mint-pro-tour.webp", width: 1152, height: 2428 },
        cover: cover("mint-pro-kit"),
        screens: proScreens("mint", [["AI agents", "agents"], ["Compare models", "models"], ["Subscriptions", "subscriptions"], ["Customers", "customers"], ["API keys", "api"]]),
        mockups: [{ title: "SaaS and AI UI kit", ...cover("mint-pro-kit") }, ...proMockups("mint", [["Everything in one file", "in-the-file"], ["Subscriptions", "subscriptions"], ["Compare models", "compare"], ["Agent builder", "agent"], ["Assistant", "assistant"], ["AI usage", "usage"], ["Dark and light", "dark-light"], ["On the phone", "phone"], ["Every screen you need", "every-screen"]])],
        features: [
          { icon: Bot, title: "AI screens", description: "Agents, knowledge, model comparison and usage" },
          { icon: Building2, title: "Customers and billing", description: "Customers, subscriptions, billing and pricing" },
          { icon: KeyRound, title: "Developers", description: "API keys, webhooks and integrations" },
          { icon: Layers, title: "Everything in Free", description: "37 screens in all, each on desktop, tablet and phone" },
        ],
      },
    },
  },
  {
    title: "Free Admin Dashboard",
    description: "Shop dashboard and sign-in screens in light and dark, for desktop, tablet and mobile.",
    href: "https://www.figma.com/community/file/1338165781528249556/free-admin-dashboard",
    users: 4700,
    template: {
      slug: "elegant",
      title: "Elegant",
      count: 18,
      card: { src: "/templates/elegant-dashboard.webp", width: 1920, height: 1528 },
      tour: { src: "/templates/elegant-tour.webp", width: 1440, height: 3323 },
      mockup: mockup("elegant"),
      cover: cover("elegant"),
      background: magmaMesh,
      screens: [
        { title: "Dashboard", description: "Sales, orders, revenue, visitors and best sellers.", src: "/templates/elegant-mockup-dashboard.webp", width: 1920, height: 1080 },
        { title: "Sales", description: "Order values, earnings, a yearly goal and sales by country.", src: "/templates/elegant-mockup-sales.webp", width: 1920, height: 1080 },
        { title: "Customers", description: "A customer list with a profile beside it.", src: "/templates/elegant-mockup-customers.webp", width: 1920, height: 1080 },
        { title: "Sign in, sign up and reset", description: "A form next to a panel in the brand colour.", src: "/templates/elegant-mockup-sign-in.webp", width: 1920, height: 1080 },
        { title: "Desktop, tablet and mobile", description: "Every screen has its own layout for 1440, 768 and 375 px.", src: "/templates/elegant-mockup-responsive.webp", width: 1920, height: 1080 },
        { title: "Dark mode", description: "Every screen also comes in dark, switched by one variable mode.", src: "/templates/elegant-mockup-dark.webp", width: 1920, height: 1080 },
        { title: "Light and dark", description: "The same components and layout in both modes.", src: "/templates/elegant-mockup-dark-light.webp", width: 1920, height: 1080 },
      ],
      coded: { live: "/live/elegant", block: "elegant", look: { scheme: "magma", dark: false }, repo: "https://github.com/WerkUI/elegant" },
      uses: ["area-chart-card", "auth-form", "auth-panel", "avatar", "balance-card", "brand-logos", "data-table", "donut-chart-card", "goal-gauge-card", "input", "insight-card", "list-card", "metric-card", "modal", "pagination", "profile-card", "progress-list", "range-chart-card", "segmented-control", "select", "sidebar", "theme-menu", "topbar", "world-map-card"],
      pro: {
        title: "Elegant Pro",
        count: 13,
        total: 19,
        covers: ["Dashboard, sales, customers and sign-in", "Orders, stock, campaigns, shop design and payouts as well"],
        description: "Everything a small online shop needs, from the first order to the payout.",
        tour: { src: "/templates/elegant-pro-tour.webp", width: 1296, height: 2647 },
        cover: cover("elegant-pro-kit"),
        screens: proScreens("elegant", [["Today", "today"], ["Best month", "overview"], ["What sold", "sales"], ["Stock", "stock"], ["Customers", "customers"], ["Shop design", "shop-design"], ["Payouts", "payouts"]]),
        mockups: [{ title: "Online shop UI kit", ...cover("elegant-pro-kit") }, ...proMockups("elegant", [["Everything in one file", "in-the-file"], ["Sales", "sales"], ["Stock", "stock"], ["Customers", "customers"], ["Payouts", "payouts"], ["Orders", "orders"], ["Dark and light", "dark-light"], ["On the phone", "phone"], ["Every screen you need", "every-screen"]])],
        features: [
          { icon: Package, title: "Orders and stock", description: "Orders, products and shelves that show what runs out" },
          { icon: Megaphone, title: "Campaigns and reviews", description: "Write to a group and answer what people say" },
          { icon: Palette, title: "Shop design", description: "Change the front page of the shop" },
          { icon: Wallet, title: "Payouts", description: "From sales to the money in the bank" },
          { icon: Layers, title: "Everything in Free", description: "19 screens in all, each on desktop, tablet and phone" },
        ],
      },
    },
  },
  {
    title: "Free Agency Template",
    description: "An agency landing page in light and dark, with variables.",
    href: "https://www.figma.com/community/file/1139461043419966408/free-agency-template",
    users: 1900,
  },
];

export type FigmaTemplate = FigmaFile & { template: NonNullable<FigmaFile["template"]> };

export const figmaTemplates = figmaFiles.filter((file): file is FigmaTemplate => file.template !== undefined);

export const getFigmaTemplate = (slug: string) => figmaTemplates.find((file) => file.template.slug === slug);

/** The paid versions, each with the free template it belongs to. */
export const proTemplates = figmaTemplates.flatMap((file) => (file.template.pro ? [{ slug: `${file.template.slug}-pro`, pro: file.template.pro, template: file }] : []));

export const getProTemplate = (slug: string) => proTemplates.find((item) => item.slug === slug);

/** For example "65.7k". */
export const formatUsers = (users: number) => `${(users / 1000).toFixed(1)}k`;

const total = figmaFiles.reduce((sum, file) => sum + file.users, 0);

/** For example "90k+". Rounded down to the nearest ten thousand. */
export const figmaUsers = `${Math.floor(total / 10000) * 10}k+`;
