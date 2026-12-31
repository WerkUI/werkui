import { nebula } from "@/templates/dark-admin/theme";
import { magma } from "@/templates/elegant/theme";
import { iris } from "@/templates/mint/theme";

const { "--chart-1": purple, "--chart-2": cyan, "--chart-4": violet } = nebula.dark;
const nebulaMesh = `radial-gradient(ellipse at 0% 100%, ${cyan}, transparent 62%), radial-gradient(ellipse at 100% 0%, ${purple}, transparent 60%), linear-gradient(color-mix(in oklab, ${violet} 55%, var(--card)), ${violet})`;

const { "--chart-1": orange, "--chart-4": peach } = magma.light;
const magmaMesh = `radial-gradient(ellipse at 0% 100%, ${orange}, transparent 62%), radial-gradient(ellipse at 100% 0%, ${peach}, transparent 60%), linear-gradient(color-mix(in oklab, ${peach} 55%, var(--card)), ${peach})`;

const { "--chart-3": indigo, "--chart-4": lilac, "--primary": irisViolet } = iris.light;
const irisMesh = `radial-gradient(ellipse at 0% 100%, ${indigo}, transparent 62%), radial-gradient(ellipse at 100% 0%, ${lilac}, transparent 60%), linear-gradient(color-mix(in oklab, ${irisViolet} 55%, var(--card)), ${irisViolet})`;

export type FigmaScreen = { title: string; description: string; src: string; width: number; height: number };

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
    /** The start page, in the hero of the template page and on the home page. */
    card: { src: string; width: number; height: number };
    /** Three pages below each other, the picture that scrolls on the gallery card (npm run templates:shots -- --tours). */
    tour: { src: string; width: number; height: number };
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
  };
};

const mockup = (slug: string) => ({
  desktop: { src: `/templates/${slug}-screen-desktop.webp`, width: 2160, height: 1620 },
  mobile: { src: `/templates/${slug}-screen-mobile.webp`, width: 780, height: 1688 },
});

// Counts as shown on Figma Community on 2026-12-26. Update them by hand now and then.
export const figmaFiles: FigmaFile[] = [
  {
    title: "Free Dark Admin Dashboards",
    description: "Dashboard and sign-in screens in dark and light, for desktop, tablet and mobile.",
    href: "https://www.figma.com/community/file/1325597018063319916/free-dark-admin-dashboards",
    users: 65700,
    template: {
      slug: "dark-admin",
      title: "Dark Admin",
      count: 15,
      card: { src: "/templates/dark-admin-analytics.webp", width: 1920, height: 2113 },
      tour: { src: "/templates/dark-admin-tour.webp", width: 1440, height: 4294 },
      mockup: mockup("dark-admin"),
      background: nebulaMesh,
      screens: [
        { title: "Analytics", description: "Visitors, traffic sources, busiest hours and a monthly goal.", src: "/templates/dark-admin-mockup-analytics.webp", width: 1920, height: 1080 },
        { title: "Sales", description: "Bookings, transactions, recent orders and earnings.", src: "/templates/dark-admin-mockup-sales.webp", width: 1920, height: 1080 },
        { title: "E-commerce", description: "Revenue, customers, stock and best sellers.", src: "/templates/dark-admin-mockup-ecommerce.webp", width: 1920, height: 1080 },
        { title: "Sign up and sign in", description: "A form with social sign-in next to a preview of the product.", src: "/templates/dark-admin-mockup-sign-up.webp", width: 1920, height: 1080 },
        { title: "Desktop, tablet and mobile", description: "Every screen has its own layout for 1440, 768 and 375 px.", src: "/templates/dark-admin-mockup-responsive.webp", width: 1920, height: 1080 },
        { title: "Light mode", description: "Every screen also comes in light, switched by one variable mode.", src: "/templates/dark-admin-mockup-light.webp", width: 1920, height: 1080 },
        { title: "Dark and light", description: "The same components and layout in both modes.", src: "/templates/dark-admin-mockup-dark-light.webp", width: 1920, height: 1080 },
      ],
      coded: { live: "/live/dark-admin", block: "dark-admin", look: { scheme: "nebula", dark: true }, repo: "https://github.com/WerkUI/dark-admin" },
      uses: ["sidebar", "page-header", "segmented-control", "kpi-card", "insight-card", "area-chart-card", "donut-chart-card", "highlight-bar-chart-card", "goal-gauge-card", "progress-list", "list-card", "metric-card", "range-chart-card", "data-table", "gauge-chart-card", "balance-card", "stat-card", "bar-chart-card", "auth-form"],
    },
  },
  {
    title: "Free Admin Dashboard UI Kit",
    description: "Dashboard, orders, board and calendar in light and dark, for desktop, tablet and mobile.",
    href: "https://www.figma.com/community/file/1244293267600418871/free-admin-dashboard-ui-kit",
    users: 18200,
    template: {
      slug: "mint",
      title: "Mint",
      count: 21,
      card: { src: "/templates/mint-dashboard.webp", width: 1920, height: 1440 },
      tour: { src: "/templates/mint-tour.webp", width: 1440, height: 2843 },
      mockup: mockup("mint"),
      background: irisMesh,
      screens: [
        { title: "Dashboard", description: "Active users by hour, earnings, four key numbers and sales against a goal.", src: "/templates/mint-mockup-dashboard.webp", width: 1920, height: 1080 },
        { title: "Orders", description: "An order list with the delivery steps and the customer beside it.", src: "/templates/mint-mockup-orders.webp", width: 1920, height: 1080 },
        { title: "Board", description: "Tasks in four columns that you move by dragging.", src: "/templates/mint-mockup-board.webp", width: 1920, height: 1080 },
        { title: "Calendar", description: "A month with events and a list of what comes next.", src: "/templates/mint-mockup-calendar.webp", width: 1920, height: 1080 },
        { title: "Sign in, sign up and reset", description: "A form next to three steps that explain the product.", src: "/templates/mint-mockup-sign-in.webp", width: 1920, height: 1080 },
        { title: "Desktop, tablet and mobile", description: "Every screen has its own layout for 1440, 768 and 375 px.", src: "/templates/mint-mockup-responsive.webp", width: 1920, height: 1080 },
        { title: "Light and dark", description: "The same components and layout in both modes.", src: "/templates/mint-mockup-dark-light.webp", width: 1920, height: 1080 },
      ],
      coded: { live: "/live/mint", block: "mint", look: { scheme: "iris", dark: false }, repo: "https://github.com/WerkUI/mint" },
      uses: ["area-chart-card", "auth-form", "avatar", "balance-card", "brand-logos", "button", "data-table", "event-calendar", "gradient-panel", "highlight-bar-chart-card", "input", "kanban-board", "kpi-card", "list-card", "modal", "pagination", "profile-card", "progress-steps", "segmented-control", "select", "sidebar", "theme-menu", "topbar"],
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

/** For example "65.7k". */
export const formatUsers = (users: number) => `${(users / 1000).toFixed(1)}k`;

const total = figmaFiles.reduce((sum, file) => sum + file.users, 0);

/** For example "90k+". Rounded down to the nearest ten thousand. */
export const figmaUsers = `${Math.floor(total / 10000) * 10}k+`;
