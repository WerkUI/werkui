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
    /** The first screen is the card and the large picture on the page. */
    screens: FigmaScreen[];
    /** Slugs of the library components that also exist in code. */
    uses: string[];
  };
};

// Counts as shown on Figma Community on 2026-12-26. Update them by hand now and then.
export const figmaFiles: FigmaFile[] = [
  {
    title: "Free Dark Admin Dashboards",
    description: "Dark dashboard screens for analytics, sales and online shops.",
    href: "https://www.figma.com/community/file/1325597018063319916/free-dark-admin-dashboards",
    users: 65700,
    template: {
      slug: "dark-admin",
      title: "Dark Admin",
      screens: [
        { title: "Analytics", description: "Visitors, traffic sources, busiest hours and a monthly goal.", src: "/templates/dark-admin-analytics.webp", width: 1920, height: 2113 },
        { title: "Sales", description: "Bookings, transactions, recent orders and earnings.", src: "/templates/dark-admin-sales.webp", width: 1920, height: 1692 },
        { title: "E-commerce", description: "Revenue, customers, stock and best sellers.", src: "/templates/dark-admin-ecommerce.webp", width: 1920, height: 1823 },
      ],
      uses: ["sidebar", "page-header", "area-chart-card", "bar-chart-card", "gauge-chart-card", "data-table", "list-card", "progress-list", "insight-card"],
    },
  },
  {
    title: "Free Admin Dashboard UI Kit",
    description: "Pre-made admin screens and the components behind them.",
    href: "https://www.figma.com/community/file/1244293267600418871/free-admin-dashboard-ui-kit",
    users: 18200,
  },
  {
    title: "Free Admin Dashboard",
    description: "A light admin dashboard with three sign-in pages.",
    href: "https://www.figma.com/community/file/1338165781528249556/free-admin-dashboard",
    users: 4700,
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
