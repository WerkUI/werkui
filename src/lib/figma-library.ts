/**
 * Address of the free WerkUI Figma file. Its node ids are the same as in the library.
 * While it is empty, the docs show no Figma button. Never put the private library here: it holds the paid screens.
 */
const file: string = "";

/** Node of each component that has a Figma version. Add a line when a new one is drawn. */
const nodes: Record<string, string> = {
  "ai-loader": "155:188",
  "ai-prompt-hero": "164:791",
  "area-chart-card": "26:133",
  "auth-form": "126:298",
  "auth-panel": "275:3942",
  avatar: "24:178",
  "balance-card": "65:419",
  "bar-chart-card": "65:902",
  "cookie-consent": "285:3876",
  "data-table": "28:269",
  "donut-chart-card": "65:755",
  "gauge-chart-card": "27:51",
  "goal-gauge-card": "111:345",
  "highlight-bar-chart-card": "110:205",
  "insight-card": "109:311",
  "kpi-card": "109:310",
  "list-card": "232:18493",
  "metric-card": "25:86",
  "model-selector": "137:45",
  "open-in-ai": "167:50",
  "page-header": "23:20",
  "preview-frame": "167:120",
  "profile-card": "273:4117",
  "progress-list": "27:80",
  "prompt-input": "138:132",
  "prompt-suggestions": "137:103",
  "segmented-control": "91:346",
  select: "24:132",
  sidebar: "21:152",
  "sparkline-card": "27:50",
  "stat-card": "16:60",
  "theme-menu": "176:187",
  topbar: "271:22734",
  "world-map-card": "232:19456",
};

export const figmaUrl = (slug: string) => (file && nodes[slug] ? `${file}?node-id=${nodes[slug].replace(":", "-")}` : undefined);
