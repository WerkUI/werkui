import type { ComponentType } from "react";
import ShimmerButtonDemo from "@/registry/werkui/examples/shimmer-button-demo";
import SocialProofDemo from "@/registry/werkui/examples/social-proof-demo";
import AnnouncementBannerDemo from "@/registry/werkui/examples/announcement-banner-demo";
import MarqueeDemo from "@/registry/werkui/examples/marquee-demo";
import CookieConsentDemo from "@/registry/werkui/examples/cookie-consent-demo";
import FlickerGridDemo from "@/registry/werkui/examples/flicker-grid-demo";
import ReplayDemo from "@/registry/werkui/examples/replay-demo";
import GradientTextDemo from "@/registry/werkui/examples/gradient-text-demo";
import BentoGridDemo from "@/registry/werkui/examples/bento-grid-demo";
import HeroSectionDemo from "@/registry/werkui/examples/hero-section-demo";
import MetricCardDemo from "@/registry/werkui/examples/metric-card-demo";
import NavbarDemo from "@/registry/werkui/examples/navbar-demo";
import PricingCardsDemo from "@/registry/werkui/examples/pricing-cards-demo";
import DataTableDemo from "@/registry/werkui/examples/data-table-demo";
import GaugeChartCardDemo from "@/registry/werkui/examples/gauge-chart-card-demo";
import ProgressListDemo from "@/registry/werkui/examples/progress-list-demo";
import SparklineCardDemo from "@/registry/werkui/examples/sparkline-card-demo";
import AreaChartCardDemo from "@/registry/werkui/examples/area-chart-card-demo";
import AvatarDemo from "@/registry/werkui/examples/avatar-demo";
import BarChartCardDemo from "@/registry/werkui/examples/bar-chart-card-demo";
import PageHeaderDemo from "@/registry/werkui/examples/page-header-demo";
import SelectDemo from "@/registry/werkui/examples/select-demo";
import SidebarDemo from "@/registry/werkui/examples/sidebar-demo";
import StatCardDemo from "@/registry/werkui/examples/stat-card-demo";
import NumberTickerDemo from "@/registry/werkui/examples/number-ticker-demo";
import TestimonialsMarqueeDemo from "@/registry/werkui/examples/testimonials-marquee-demo";
import SectionHeaderDemo from "@/registry/werkui/examples/section-header-demo";
import WordRotateDemo from "@/registry/werkui/examples/word-rotate-demo";
import TiltedShowcaseDemo from "@/registry/werkui/examples/tilted-showcase-demo";
import StatsGridDemo from "@/registry/werkui/examples/stats-grid-demo";
import FeatureCardsDemo from "@/registry/werkui/examples/feature-cards-demo";
import LogoCloudDemo from "@/registry/werkui/examples/logo-cloud-demo";
import FaqAccordionDemo from "@/registry/werkui/examples/faq-accordion-demo";
import CtaSectionDemo from "@/registry/werkui/examples/cta-section-demo";
import GradientPanelDemo from "@/registry/werkui/examples/gradient-panel-demo";
import GridFrameDemo from "@/registry/werkui/examples/grid-frame-demo";
import FoundationGridDemo from "@/registry/werkui/examples/foundation-grid-demo";
import CardBridgeDemo from "@/registry/werkui/examples/card-bridge-demo";
import ConnectedCardsDemo from "@/registry/werkui/examples/connected-cards-demo";
import SpotlightCarouselDemo from "@/registry/werkui/examples/spotlight-carousel-demo";
import SelectionTextDemo from "@/registry/werkui/examples/selection-text-demo";
import TemplateGalleryDemo from "@/registry/werkui/examples/template-gallery-demo";
import FeatureTabsDemo from "@/registry/werkui/examples/feature-tabs-demo";
import FeatureStepsDemo from "@/registry/werkui/examples/feature-steps-demo";
import ComparisonTableDemo from "@/registry/werkui/examples/comparison-table-demo";
import TokenSwatchesDemo from "@/registry/werkui/examples/token-swatches-demo";
import FooterDemo from "@/registry/werkui/examples/footer-demo";
import PromptInputDemo from "@/registry/werkui/examples/prompt-input-demo";
import ModelSelectorDemo from "@/registry/werkui/examples/model-selector-demo";
import PromptSuggestionsDemo from "@/registry/werkui/examples/prompt-suggestions-demo";
import AiPromptHeroDemo from "@/registry/werkui/examples/ai-prompt-hero-demo";
import BrandLogosDemo from "@/registry/werkui/examples/brand-logos-demo";
import OpenInAiDemo from "@/registry/werkui/examples/open-in-ai-demo";
import PreviewFrameDemo from "@/registry/werkui/examples/preview-frame-demo";
import ThemeMenuDemo from "@/registry/werkui/examples/theme-menu-demo";
import ThemeWallDemo from "@/registry/werkui/examples/theme-wall-demo";
import InsightCardDemo from "@/registry/werkui/examples/insight-card-demo";
import ListCardDemo from "@/registry/werkui/examples/list-card-demo";
import WorldMapCardDemo from "@/registry/werkui/examples/world-map-card-demo";
import DonutChartCardDemo from "@/registry/werkui/examples/donut-chart-card-demo";
import KpiCardDemo from "@/registry/werkui/examples/kpi-card-demo";
import HighlightBarChartCardDemo from "@/registry/werkui/examples/highlight-bar-chart-card-demo";
import RangeChartCardDemo from "@/registry/werkui/examples/range-chart-card-demo";
import GoalGaugeCardDemo from "@/registry/werkui/examples/goal-gauge-card-demo";
import BalanceCardDemo from "@/registry/werkui/examples/balance-card-demo";
import SegmentedControlDemo from "@/registry/werkui/examples/segmented-control-demo";
import AuthFormDemo from "@/registry/werkui/examples/auth-form-demo";
import IconLinkDemo from "@/registry/werkui/examples/icon-link-demo";
import ImageGalleryDemo from "@/registry/werkui/examples/image-gallery-demo";
import ProductHeroDemo from "@/registry/werkui/examples/product-hero-demo";
import OfferCardDemo from "@/registry/werkui/examples/offer-card-demo";
import BlockGalleryDemo from "@/registry/werkui/examples/block-gallery-demo";
import PreviewWindowDemo from "@/registry/werkui/examples/preview-window-demo";
import TabLinksDemo from "@/registry/werkui/examples/tab-links-demo";
import PreviewMarqueeDemo from "@/registry/werkui/examples/preview-marquee-demo";
import TopbarDemo from "@/registry/werkui/examples/topbar-demo";
import PaginationDemo from "@/registry/werkui/examples/pagination-demo";
import ProfileCardDemo from "@/registry/werkui/examples/profile-card-demo";
import AuthPanelDemo from "@/registry/werkui/examples/auth-panel-demo";
import ModalDemo from "@/registry/werkui/examples/modal-demo";
import InputDemo from "@/registry/werkui/examples/input-demo";

export type PropDoc = { name: string; type: string; default?: string; description: string };

export type RegistryComponent = {
  slug: string;
  title: string;
  description: string;
  category: "Buttons" | "Text" | "Layout" | "Sections" | "Dashboard" | "AI";
  /** Path of the component source, relative to the project root. */
  file: string;
  Demo: ComponentType;
  props: PropDoc[];
  /** npm packages the component needs (informational on the docs page). */
  dependencies?: string[];
  /** Slugs of other WerkUI components it builds on. */
  uses?: string[];
  /** Shown with a "New" badge in navigation. Keep it on the latest release only. */
  isNew?: boolean;
};

/** Order of the groups in the docs. A category that is not listed goes last. */
const categoryOrder: string[] = ["AI", "Sections", "Dashboard", "Text", "Buttons", "Layout"];

const f = (slug: string) => `src/registry/werkui/${slug}.tsx`;

export const components: RegistryComponent[] = [
  {
    slug: "bar-chart-card",
    title: "Bar Chart Card",
    description: "A dashboard card with a diverging bar chart, a legend and axis labels. Built with plain CSS, so it needs no chart library.",
    category: "Dashboard",
    file: f("bar-chart-card"),
    Demo: BarChartCardDemo,
    props: [
      { name: "title", type: "ReactNode", description: "Card heading." },
      { name: "action", type: "ReactNode", description: "Slot on the right of the heading, for example a period select." },
      { name: "data", type: "{ label: string; above: number; below: number }[]", description: "One entry per bar. below is a positive number drawn under the zero line." },
      { name: "aboveLabel", type: "string", description: "Legend and tooltip name of the series above zero." },
      { name: "belowLabel", type: "string", description: "Legend and tooltip name of the series below zero." },
      { name: "step", type: "number", default: "100", description: "Distance between grid lines and Y-axis labels." },
      { name: "belowTone", type: '"chart-2" | "soft"', default: '"chart-2"', description: "Colour of the bars below zero: its own colour, or a softer shade of the bars above." },
      { name: "insight", type: "ReactNode", description: "One finding, shown under the chart." },
      { name: "formatTick", type: "(value: number) => string", description: "Format Y-axis labels. Defaults to a signed number." },
    ],
  },
  {
    slug: "stat-card",
    title: "Stat Card",
    description: "A dashboard metric with a label, a large value, a caption and an optional progress ring. Group several in one card.",
    category: "Dashboard",
    file: f("stat-card"),
    Demo: StatCardDemo,
    props: [
      { name: "label", type: "string", description: "Short name of the metric." },
      { name: "value", type: "ReactNode", description: "The headline number." },
      { name: "caption", type: "ReactNode", description: "Small line under the value, for example the period." },
      { name: "progress", type: "number", description: "0 to 100. Shows a progress ring on the right when set." },
      { name: "StatCardGroup", type: "component", description: "Card surface for several StatCards: stacked with dividers on phones, equal columns from the sm breakpoint up." },
    ],
  },
  {
    slug: "sidebar",
    title: "Sidebar",
    description: "App navigation for dashboards. Sticky beside the content on desktop, an off-canvas drawer on phones and tablets, with collapsible groups, an active state, search and a user card.",
    category: "Dashboard",
    file: f("sidebar"),
    Demo: SidebarDemo,
    dependencies: ["lucide-react"],
    props: [
      { name: "SidebarProvider", type: "component", description: "Holds the drawer's open state so a SidebarTrigger can open it. Prop: defaultOpen." },
      { name: "Sidebar", type: "component", description: "The panel. Sticky from lg up, a drawer below lg (Escape or the backdrop closes it)." },
      { name: "variant", type: '"default" | "floating"', default: '"default"', description: "On Sidebar. floating shows the panel as a rounded card with space around it from lg up." },
      { name: "SidebarTrigger", type: "component", description: "Menu button that opens the drawer. Hidden from lg up." },
      { name: "SidebarHeader / SidebarSearch / SidebarContent / SidebarFooter", type: "component", description: "Logo area, search field, scrollable nav and bottom area." },
      { name: "SidebarItem", type: "component", description: "A link. Props: icon, active (accent background, left bar, aria-current), trailing, as (the link component of your router)." },
      { name: "SidebarGroup", type: "component", description: "Collapsible group on a native details element. Props: label, icon, active, defaultOpen." },
      { name: "SidebarUser", type: "component", description: "Signed-in user card. Props: name, description, avatar (initials when missing)." },
      { name: "SidebarSeparator", type: "component", description: "Thin divider between sections." },
    ],
  },
  {
    slug: "page-header",
    title: "Page Header",
    description: "The title row at the top of a dashboard page: title, description, an optional leading element and actions. Stacks on phones, one row from sm up.",
    category: "Dashboard",
    file: f("page-header"),
    Demo: PageHeaderDemo,
    props: [
      { name: "title", type: "ReactNode", description: "Page title." },
      { name: "titleAs", type: '"h1" | "h2"', default: '"h1"', description: "Heading level of the title. Use h1 once per page." },
      { name: "description", type: "ReactNode", description: "One line under the title." },
      { name: "leading", type: "ReactNode", description: "Element before the title, e.g. a SidebarTrigger." },
      { name: "actions", type: "ReactNode", description: "Buttons or filters on the right; they wrap under the title on phones." },
    ],
  },
  {
    slug: "select",
    title: "Select",
    description: "A styled native select for filters and periods. Keyboard, screen readers and phone pickers work as the browser provides. Optional leading icon, two sizes.",
    category: "Dashboard",
    file: f("select"),
    Demo: SelectDemo,
    dependencies: ["lucide-react"],
    props: [
      { name: "size", type: '"sm" | "md"', default: '"md"', description: "Height of the control: 32px or 36px." },
      { name: "icon", type: "ReactNode", description: "Icon shown before the value." },
      { name: "children", type: "<option> elements", description: "The choices. Give the select an aria-label or a label." },
    ],
  },
  {
    slug: "avatar",
    title: "Avatar",
    description: "A round user picture, or initials on the primary colour when there is no image. Three sizes, a status dot, and AvatarGroup for overlapping stacks with a +N chip.",
    category: "Dashboard",
    file: f("avatar"),
    Demo: AvatarDemo,
    props: [
      { name: "name", type: "string", description: "Full name: alt text and initials." },
      { name: "src", type: "string", description: "Image URL. Initials are shown when missing." },
      { name: "size", type: '"sm" | "md" | "lg" | "xl"', default: '"md"', description: "24, 32, 40 or 64px." },
      { name: "tone", type: '"brand" | "neutral"', default: '"brand"', description: "Colours of the initials. neutral keeps long lists calm." },
      { name: "status", type: '"online" | "away" | "offline"', description: "Dot at the bottom right (success, warning or muted token)." },
      { name: "AvatarGroup", type: "component", description: "Overlapping avatars. Props: max (default 4), size of the +N chip." },
    ],
  },
  {
    slug: "metric-card",
    title: "Metric Card",
    description: "A KPI card: label with an icon, a large value and a change badge that turns success or destructive with the sign. MetricCardGrid lays them out in as many columns as fit.",
    category: "Dashboard",
    file: f("metric-card"),
    Demo: MetricCardDemo,
    dependencies: ["lucide-react"],
    props: [
      { name: "label", type: "string", description: "Name of the metric." },
      { name: "value", type: "ReactNode", description: "The headline number." },
      { name: "icon", type: "ReactNode", description: "Icon before the label." },
      { name: "delta", type: "number", description: "Change in percent. Positive: success badge, negative: destructive badge." },
      { name: "description", type: "ReactNode", description: "Small line under the value." },
      { name: "action", type: "ReactNode", description: "Element at the top right, e.g. a menu button. Hidden in the compact variant and when the card is narrower than 13rem." },
      { name: "variant", type: "\"default\" | \"compact\" | \"tile\"", default: "\"default\"", description: "compact stacks the badge under the value and hides the action. tile puts a large icon on the left. The default variant stacks the badge by itself when the card is narrower than 13rem." },
      { name: "highlight", type: "boolean", default: "false", description: "Shows the card in the brand colour, for the one number that matters most. Set --highlight-image to give it a gradient." },
      { name: "MetricCardGrid", type: "component", description: "Two columns on phones, as many 14rem columns as fit from sm up." },
    ],
  },
  {
    slug: "area-chart-card",
    title: "Area Chart Card",
    description: "A smooth area chart for one or two series in a card, with a headline value, a badge slot, a legend and an action slot. Pure SVG, no chart library; colours from chart-1 and chart-2.",
    category: "Dashboard",
    file: f("area-chart-card"),
    Demo: AreaChartCardDemo,
    props: [
      { name: "title", type: "ReactNode", description: "Card title." },
      { name: "value", type: "ReactNode", description: "Headline number under the title." },
      { name: "badge", type: "ReactNode", description: "Element next to the value, e.g. a change badge." },
      { name: "action", type: "ReactNode", description: "Top right slot, e.g. a Select." },
      { name: "labels", type: "string[]", description: "X-axis labels. Every second label hides on phones." },
      { name: "series", type: "{ name: string; values: number[] }[]", description: "One or two series: the first is filled (chart-1), the second a dashed line (chart-2)." },
      { name: "ticks", type: "number", default: "5", description: "Grid lines above zero." },
      { name: "marker", type: "number", description: "Index of the label that shows its value until the visitor points at another one." },
      { name: "insight", type: "ReactNode", description: "One finding, shown under the chart." },
      { name: "formatTick", type: "(value: number) => string", description: "Formats Y-axis labels and tooltips." },
    ],
  },
  {
    slug: "sparkline-card",
    title: "Sparkline Card",
    description: "A small card with a value, a badge slot and a compact line or bar chart, with a footer line and an action. Pure SVG.",
    category: "Dashboard",
    file: f("sparkline-card"),
    Demo: SparklineCardDemo,
    props: [
      { name: "title", type: "ReactNode", description: "Card title." },
      { name: "value", type: "ReactNode", description: "Headline number." },
      { name: "badge", type: "ReactNode", description: "Element next to the value." },
      { name: "data", type: "number[]", description: "The series, oldest first." },
      { name: "variant", type: '"line" | "bar"', default: '"line"', description: "Line in chart-1, or bars alternating chart-1 and chart-2." },
      { name: "footer", type: "ReactNode", description: "Small line at the bottom." },
      { name: "action", type: "ReactNode", description: "Bottom right slot, e.g. a link." },
    ],
  },
  {
    slug: "gauge-chart-card",
    title: "Gauge Chart Card",
    description: "A half-circle gauge split into up to five parts of a whole (chart-1 to chart-5), with the total in the middle and a legend with values.",
    category: "Dashboard",
    file: f("gauge-chart-card"),
    Demo: GaugeChartCardDemo,
    props: [
      { name: "segments", type: "{ label: string; value: number }[]", description: "Up to five parts of the whole." },
      { name: "title", type: "ReactNode", description: "Card title." },
      { name: "action", type: "ReactNode", description: "Top right slot." },
      { name: "value", type: "ReactNode", description: "Number in the middle. Defaults to the total." },
      { name: "caption", type: "ReactNode", description: "Line under the number." },
      { name: "formatValue", type: "(value: number) => string", description: "Formats the total and legend values." },
    ],
  },
  {
    slug: "donut-chart-card",
    title: "Donut Chart Card",
    description: "A donut split into up to five parts of a whole (chart-1 to chart-5), with a number in the middle and a legend. The parts draw themselves when the card appears. Pure SVG.",
    category: "Dashboard",
    file: f("donut-chart-card"),
    Demo: DonutChartCardDemo,
    props: [
      { name: "segments", type: '{ label: string; value: number }[]', description: "Up to five parts of the whole." },
      { name: "title", type: 'ReactNode', description: "Card title." },
      { name: "action", type: 'ReactNode', description: "Top right slot." },
      { name: "value", type: 'ReactNode', description: "Number in the middle. Defaults to the total." },
      { name: "caption", type: 'ReactNode', description: "Line under the number." },
      { name: "formatValue", type: '(value: number, share: number) => string', description: "Formats the legend values. Defaults to the share in percent." },
    ],
  },
  {
    slug: "kpi-card",
    title: "KPI Card",
    description: "One key number with an icon, its change and a small line, bars or a meter. Set lowerIsBetter when a drop is good news.",
    category: "Dashboard",
    file: f("kpi-card"),
    Demo: KpiCardDemo,
    dependencies: ["lucide-react"],
    props: [
      { name: "label", type: 'string', description: "Name of the number." },
      { name: "value", type: 'ReactNode', description: "The number." },
      { name: "icon", type: 'ReactNode', description: "Icon in the circle before the name." },
      { name: "href", type: 'string', description: "Shows a round arrow link at the top right." },
      { name: "linkLabel", type: 'string', description: "Accessible name of the arrow link." },
      { name: "delta", type: 'number', description: "Change in percent, green when it is good and red when it is not." },
      { name: "lowerIsBetter", type: 'boolean', default: "false", description: "Counts a drop as good, e.g. for the bounce rate." },
      { name: "comparison", type: 'ReactNode', description: "Text next to the change, e.g. vs last year." },
      { name: "detail", type: 'ReactNode', description: "Small line under the change. Not shown with the meter." },
      { name: "chart", type: '{ type: "line" | "bars"; data: number[] } | { type: "meter"; value: number }', description: "The small chart. The meter goes from 0 to 100." },
    ],
  },
  {
    slug: "highlight-bar-chart-card",
    title: "Highlight Bar Chart Card",
    description: "Bars with the highest one in full colour and a dashed line for the average, e.g. the busiest hours of a day. Point at a bar to see its value.",
    category: "Dashboard",
    file: f("highlight-bar-chart-card"),
    Demo: HighlightBarChartCardDemo,
    props: [
      { name: "title", type: 'ReactNode', description: "Card title." },
      { name: "description", type: 'ReactNode', description: "Line under the title." },
      { name: "stat", type: '{ label: string; value: ReactNode }', description: "Small pill at the top right, e.g. a total." },
      { name: "data", type: '{ label: string; value: number }[]', description: "One entry per bar." },
      { name: "peakLabel", type: 'string', default: '"Peak"', description: "Word before the highest bar." },
      { name: "averageLabel", type: 'string', default: '"Avg"', description: "Word before the average. An empty string hides the line." },
      { name: "formatValue", type: '(value: number) => string', description: "Formats the values in the labels." },
    ],
  },
  {
    slug: "range-chart-card",
    title: "Range Chart Card",
    description: "One range per label: a bar for the usual range and a thin line for the lowest and highest value. Pure CSS, no chart library.",
    category: "Dashboard",
    file: f("range-chart-card"),
    Demo: RangeChartCardDemo,
    dependencies: ["lucide-react"],
    props: [
      { name: "title", type: 'ReactNode', description: "Card title." },
      { name: "action", type: 'ReactNode', description: "Top right slot, e.g. a Select." },
      { name: "data", type: '{ label, min, low, high, max }[]', description: "One entry per range. min and max draw the line, low and high the bar." },
      { name: "step", type: 'number', default: "1000", description: "Distance between grid lines." },
      { name: "insight", type: 'ReactNode', description: "One finding, shown under the chart." },
      { name: "formatTick", type: '(value: number) => string', description: "Formats the Y-axis labels." },
    ],
  },
  {
    slug: "goal-gauge-card",
    title: "Goal Gauge Card",
    description: "Progress towards a goal on a gauge of ticks, with the numbers behind it. The rows move under the gauge when the card is narrow.",
    category: "Dashboard",
    file: f("goal-gauge-card"),
    Demo: GoalGaugeCardDemo,
    props: [
      { name: "value", type: 'number', description: "Where the number stands now." },
      { name: "max", type: 'number', description: "The goal." },
      { name: "title", type: 'ReactNode', description: "Card title." },
      { name: "description", type: 'ReactNode', description: "Line under the title." },
      { name: "action", type: 'ReactNode', description: "Top right slot, e.g. a button." },
      { name: "caption", type: 'ReactNode', description: "Line under the percentage." },
      { name: "details", type: '{ label: string; value: ReactNode; highlight?: boolean }[]', description: "Rows next to the gauge." },
    ],
  },
  {
    slug: "balance-card",
    title: "Balance Card",
    description: "An amount with its change and one full-width button, e.g. earnings that can be paid out.",
    category: "Dashboard",
    file: f("balance-card"),
    Demo: BalanceCardDemo,
    props: [
      { name: "title", type: 'ReactNode', description: "Card title." },
      { name: "value", type: 'ReactNode', description: "The amount." },
      { name: "icon", type: 'ReactNode', description: "Icon in the tile at the top right." },
      { name: "delta", type: 'number', description: "Change in percent." },
      { name: "caption", type: 'ReactNode', description: "Line under the change." },
      { name: "action", type: 'ReactNode', description: "Button at the bottom." },
    ],
  },
  {
    slug: "segmented-control",
    title: "Segmented Control",
    description: "One choice out of a few, side by side in a pill, e.g. the period of a chart. Radio buttons underneath, so arrow keys work and a form can read it.",
    category: "Buttons",
    file: f("segmented-control"),
    Demo: SegmentedControlDemo,
    props: [
      { name: "label", type: 'string', description: "What the choice is about, for screen readers." },
      { name: "options", type: '{ value: string; label: ReactNode }[]', description: "The choices." },
      { name: "value", type: 'string', description: "Chosen value when you control it." },
      { name: "defaultValue", type: 'string', description: "Value chosen at the start." },
      { name: "onValueChange", type: '(value: string) => void', description: "Called with the new value." },
      { name: "name", type: 'string', description: "Name of the field in a form." },
    ],
  },
  {
    slug: "auth-form",
    title: "Auth Form",
    description: "Sign in, sign up and forgot password in one component, with social sign-in buttons. The fields work with password managers.",
    category: "Sections",
    file: f("auth-form"),
    Demo: AuthFormDemo,
    props: [
      { name: "mode", type: '"sign-in" | "sign-up" | "forgot-password"', default: '"sign-in"', description: "Which fields and texts the form shows." },
      { name: "title / description", type: 'ReactNode', description: "Heading and the line under it. Every mode has its own default." },
      { name: "titleAs", type: '"h1" | "h2" | "h3"', default: '"h1"', description: "Heading level of the title." },
      { name: "providers", type: '{ name: string; icon?: ReactNode; onClick?: () => void }[]', description: "Buttons for social sign-in." },
      { name: "providerLayout", type: '"grid" | "stack"', default: '"grid"', description: "Two columns, or under each other with a longer label." },
      { name: "action / onSubmit", type: 'form props', description: "Handle the form. The fields are called name, email and password." },
      { name: "submitLabel", type: 'ReactNode', description: "Text of the main button." },
      { name: "pending", type: 'boolean', description: "Blocks the main button while the form is being sent." },
      { name: "error", type: 'ReactNode', description: "Message above the main button." },
      { name: "forgotHref", type: 'string', description: "Link to the page that resets the password." },
      { name: "switchHref", type: 'string', description: "Link to sign up, or back to sign in." },
      { name: "legal", type: 'ReactNode', description: "Small print under the form." },
    ],
  },
  {
    slug: "progress-list",
    title: "Progress List",
    description: "Labelled progress bars for shares, such as users by country or team progress. Each bar is an accessible progressbar.",
    category: "Dashboard",
    file: f("progress-list"),
    Demo: ProgressListDemo,
    props: [
      { name: "items", type: "{ label: ReactNode; value: number; display?: ReactNode; color? }[]", description: "Rows: label, 0 to 100, optional text on the right, optional colour of that bar." },
      { name: "color", type: '"primary" | "chart-1" … "chart-5"', default: '"primary"', description: "Bar colour token." },
    ],
  },
  {
    slug: "data-table",
    title: "Data Table",
    description: "A table in a card with a title, an action slot, optional row selection and columns that hide below a breakpoint. Scrolls inside its card, never the page. StatusBadge for row states.",
    category: "Dashboard",
    file: f("data-table"),
    Demo: DataTableDemo,
    props: [
      { name: "columns", type: "DataTableColumn<T>[]", description: "key, header, cell(row), align, hideBelow (sm | md | lg), className." },
      { name: "rows", type: "T[]", description: "The data." },
      { name: "getRowId", type: "(row: T) => string", description: "Stable id of a row." },
      { name: "selectable", type: "boolean", description: "Adds checkboxes and a select-all checkbox." },
      { name: "tintedHeader", type: "boolean", description: "Tints the header row." },
      { name: "activeRowId", type: "string", description: "Id of the row that is open next to the table, e.g. in a Profile Card." },
      { name: "EntityCell", type: "component", description: "A cell with a picture and two lines. Props: media, title, subtitle." },
      { name: "defaultSelected", type: "string[]", description: "Ids of the rows that are selected at the start." },
      { name: "onSelectionChange", type: "(ids: string[]) => void", description: "Called with the selected ids." },
      { name: "title / action / footer", type: "ReactNode", description: "Card title, top right slot, area under the table." },
      { name: "caption", type: "string", description: "Accessible name. Defaults to the title." },
      { name: "empty", type: "ReactNode", default: '"No results."', description: "Shown when there are no rows." },
      { name: "StatusBadge", type: "component", description: 'tone: "success" | "warning" | "destructive" | "neutral".' },
    ],
  },
  {
    slug: "navbar",
    title: "Navbar",
    description: "A sticky navigation bar with dropdown menus, a featured card, a blurred background on scroll and an accessible mobile menu.",
    category: "Sections",
    file: f("navbar"),
    Demo: NavbarDemo,
    dependencies: ["lucide-react"],
    props: [
      { name: "logo", type: "ReactNode", description: "Logo or brand, usually a link to the home page." },
      { name: "links", type: "{ label: string; href?: string; items?: NavbarItem[]; featured?: NavbarFeatured }[]", description: "Navigation links. A link with items opens a menu. Each item has a label, href, description, icon and badge. featured adds a card with a picture beside the items." },
      { name: "actions", type: "ReactNode", description: "Buttons shown on the right." },
      { name: "--page-width", type: "CSS variable", default: "72rem", description: "Widest the content gets. Set it on a parent to share one width between Navbar, Footer and Grid Frame." },
      { name: "tools", type: "ReactNode", description: "Small controls that stay visible on phones next to the menu button, for example search." },
      { name: "linkAs", type: "ElementType", default: '"a"', description: "Element used for the links, for example Link from next/link. From a server component, pass a client component." },
    ],
  },
  {
    slug: "pricing-cards",
    title: "Pricing Cards",
    description: "Pricing plans with one-time prices or a monthly and yearly toggle, and a highlighted featured plan.",
    category: "Sections",
    file: f("pricing-cards"),
    Demo: PricingCardsDemo,
    dependencies: ["lucide-react"],
    props: [
      { name: "plans", type: "PricingPlan[]", description: "Plans with name, price, features, cta and optional priceNote, featured and badge. A single price hides the billing toggle." },
      { name: "currency", type: "string", default: '"$"', description: "Currency symbol for numeric prices." },
      { name: "defaultBilling", type: '"monthly" | "yearly"', default: '"monthly"', description: "Initially selected billing period." },
      { name: "yearlyLabel", type: "string", description: 'Small label beside the yearly option, e.g. "Save 20%".' },
    ],
  },
  {
    slug: "testimonials-marquee",
    title: "Testimonials Marquee",
    description: "Rows of testimonial cards that scroll in opposite directions and pause on hover.",
    category: "Sections",
    file: f("testimonials-marquee"),
    Demo: TestimonialsMarqueeDemo,
    uses: ["marquee"],
    props: [
      { name: "testimonials", type: "Testimonial[]", description: "Items with name, quote and optional handle and avatar." },
      { name: "rows", type: "number", default: "2", description: "Number of scrolling rows. Rows alternate direction." },
      { name: "duration", type: "string", default: '"40s"', description: "Time for one loop." },
    ],
  },
  {
    slug: "hero-section",
    title: "Hero Section",
    description: "A staggered-reveal hero with announcement, headline, copy, actions and optional media.",
    category: "Sections",
    file: f("hero-section"),
    Demo: HeroSectionDemo,
    dependencies: ["motion"],
    props: [
      { name: "announcement", type: "ReactNode", description: "Pill above the title, e.g. an AnnouncementBanner." },
      { name: "title", type: "ReactNode", description: "The headline." },
      { name: "description", type: "ReactNode", description: "Supporting copy." },
      { name: "actions", type: "ReactNode", description: "Buttons or links under the copy." },
      { name: "media", type: "ReactNode", description: "Product screenshot or demo. Below the text when centered, on the right when split." },
      { name: "layout", type: '"centered" | "split"', default: '"centered"', description: "split puts the text on the left and the media on the right from the lg breakpoint." },
      { name: "tone", type: '"default" | "inverted"', default: '"default"', description: "inverted sets light text for heroes on a brand-coloured surface." },
    ],
  },
  {
    slug: "bento-grid",
    title: "Bento Grid",
    description: "A responsive bento layout of feature cards with hover reveal and a background slot.",
    category: "Sections",
    file: f("bento-grid"),
    Demo: BentoGridDemo,
    dependencies: ["lucide-react"],
    props: [
      { name: "name", type: "string", description: "Card title." },
      { name: "description", type: "string", description: "Card copy." },
      { name: "icon", type: "ReactNode", description: "Icon shown above the title." },
      { name: "href", type: "string", description: "Link target for the call to action." },
      { name: "cta", type: "string", default: '"Learn more"', description: "Call-to-action label." },
      { name: "background", type: "ReactNode", description: "Decorative element behind the text." },
    ],
  },
  {
    slug: "marquee",
    title: "Marquee",
    description: "An infinite, CSS-only scrolling track for logos, testimonials or badges.",
    category: "Layout",
    file: f("marquee"),
    Demo: MarqueeDemo,
    props: [
      { name: "reverse", type: "boolean", default: "false", description: "Run in the opposite direction." },
      { name: "pauseOnHover", type: "boolean", default: "false", description: "Pause while hovered." },
      { name: "vertical", type: "boolean", default: "false", description: "Scroll vertically." },
      { name: "repeat", type: "number", default: "4", description: "How many times the content repeats." },
    ],
  },
  {
    slug: "shimmer-button",
    title: "Shimmer Button",
    description: "A primary call-to-action button with a looping light sweep.",
    category: "Buttons",
    file: f("shimmer-button"),
    Demo: ShimmerButtonDemo,
    props: [
      { name: "shimmerColor", type: "string", default: '"#ffffff"', description: "Colour of the light sweep." },
      { name: "background", type: "string", default: '"var(--foreground)"', description: "Any CSS background for the button face." },
      { name: "shimmerDuration", type: "string", default: '"2.5s"', description: "Duration of one sweep." },
    ],
  },
  {
    slug: "announcement-banner",
    title: "Announcement Banner",
    description: "A pill-shaped link with a badge, used above hero headlines.",
    category: "Buttons",
    file: f("announcement-banner"),
    Demo: AnnouncementBannerDemo,
    dependencies: ["lucide-react"],
    props: [
      { name: "badge", type: "string", default: '"New"', description: "Highlighted label." },
      { name: "href", type: "string", default: '"#"', description: "Link target." },
    ],
  },
  {
    slug: "social-proof",
    title: "Social Proof",
    description: "Overlapping round pictures next to a number of users, for the space under the buttons of a hero. Add a star rating when you have real reviews.",
    category: "Sections",
    file: f("social-proof"),
    Demo: SocialProofDemo,
    dependencies: ["lucide-react"],
    uses: ["avatar"],
    props: [
      { name: "avatars", type: "string[]", description: "Image URLs of the round pictures. They are decoration, so screen readers skip them." },
      { name: "title", type: "ReactNode", description: 'The number or claim, e.g. "2,000+ teams".' },
      { name: "description", type: "ReactNode", description: "What the number counts, or where it comes from." },
      { name: "rating", type: "number", description: "Average rating out of 5, shown as stars before the title. Parts of a star work too, e.g. 4.5." },
    ],
  },
  {
    slug: "cookie-consent",
    title: "Cookie Consent",
    description: "A small card at the bottom of the page that asks for consent. Accept and Decline look the same, and the page stays usable. It reports the answer and leaves saving it and loading scripts to you.",
    category: "Layout",
    file: f("cookie-consent"),
    Demo: CookieConsentDemo,
    props: [
      { name: "children", type: "ReactNode", description: "What the cookies are for, in one or two sentences." },
      { name: "title", type: "ReactNode", default: '"Cookies"', description: "Heading of the card." },
      { name: "policyHref", type: "string", description: "Page with the details." },
      { name: "policyLabel", type: "ReactNode", default: '"Read more"', description: "Text of that link." },
      { name: "onAccept", type: "() => void", description: "Called when the visitor accepts. Save the answer and load your scripts here." },
      { name: "onDecline", type: "() => void", description: "Called when the visitor declines or takes the consent back." },
      { name: "acceptLabel", type: "ReactNode", default: '"Accept"', description: "Text of the first answer." },
      { name: "declineLabel", type: "ReactNode", default: '"Decline"', description: "Text of the second answer." },
      { name: "focusOnOpen", type: "boolean", default: "false", description: "Move the keyboard focus to the card, and back when it closes. Use it when the card opens from a settings button." },
    ],
  },
  {
    slug: "flicker-grid",
    title: "Flicker Grid",
    description: "Small squares that keep changing their opacity. Fill the background of a section, or draw a logo or a word with them. Follows the theme, stops off screen and stays still for reduced motion.",
    category: "Layout",
    file: f("flicker-grid"),
    Demo: FlickerGridDemo,
    props: [
      { name: "rows", type: "string[]", description: 'Draws a shape instead of filling the box: one string per row, "." for an empty place, "X" or "1" to "9" for a square. The number picks a colour. The shape scales with its width.' },
      { name: "colors", type: "string[]", description: 'Text colour classes for the squares, e.g. "text-primary dark:text-white". By default they take the text colour.' },
      { name: "size", type: "number", default: "4", description: "Side of a square in pixels. Without rows only." },
      { name: "gap", type: "number", default: "0.5", description: "Space between two squares, as a part of the square." },
      { name: "radius", type: "number", default: "0.25", description: "Rounding of the squares: 0 is square and 0.5 is a circle." },
      { name: "speed", type: "number", default: "0.4", description: "How often a square changes: 1 is about once a second." },
      { name: "opacity", type: "[min, max]", default: "[0.15, 1]", description: "Opacity range of the squares." },
    ],
  },
  {
    slug: "replay",
    title: "Replay",
    description: "Starts the entrance animations of the components inside it when they scroll into view, so nobody misses a chart being drawn. It can also repeat them, for a hero or a demo.",
    category: "Layout",
    file: f("replay"),
    Demo: ReplayDemo,
    isNew: true,
    props: [
      { name: "every", type: "number", description: "Seconds between two runs. Without it the animations play once." },
      { name: "amount", type: "number", default: "0.2", description: "Part of the box that must be visible before the animations start, from 0 to 1." },
    ],
  },
  {
    slug: "gradient-text",
    title: "Gradient Text",
    description: "Inline text with a slowly moving gradient. Uses your chart colour tokens.",
    category: "Text",
    file: f("gradient-text"),
    Demo: GradientTextDemo,
    props: [{ name: "className", type: "string", description: "Extra classes, e.g. to change the font size." }],
  },
  {
    slug: "number-ticker",
    title: "Number Ticker",
    description: "Counts a number up when it scrolls into view. Formats with Intl (currency, compact, percent), keeps digits steady with tabular figures and shows the final value at once for reduced motion.",
    category: "Text",
    file: f("number-ticker"),
    Demo: NumberTickerDemo,
    dependencies: ["motion"],
    props: [
      { name: "value", type: "number", description: "The number to count up to." },
      { name: "from", type: "number", default: "0", description: "The number to start from." },
      { name: "duration", type: "number", default: "1", description: "Length of the count in seconds." },
      { name: "delay", type: "number", default: "0", description: "Seconds to wait after the number scrolls into view. Use it to stagger several tickers." },
      { name: "format", type: "Intl.NumberFormatOptions", description: "Number format, e.g. { notation: \"compact\" } for 482.6K, { style: \"percent\" } or { style: \"currency\", currency: \"USD\" }." },
      { name: "locale", type: "string", default: "\"en-US\"", description: "Locale for formatting. Fixed by default so server and client render the same text." },
      { name: "prefix", type: "ReactNode", description: "Shown before the number." },
      { name: "suffix", type: "ReactNode", description: "Shown after the number, e.g. \"+\"." },
    ],
  },
  {
    slug: "tilted-showcase",
    title: "Tilted Showcase",
    description: "A wall of screens in columns on a tilted 3D plane. Columns drift in opposite directions and fade at the edges. Made for hero media.",
    category: "Sections",
    file: f("tilted-showcase"),
    Demo: TiltedShowcaseDemo,
    uses: ["marquee"],
    props: [
      { name: "items", type: "ReactNode[]", description: "Screens or cards to show, dealt into columns in order." },
      { name: "columns", type: "number", default: "3", description: "Number of columns." },
      { name: "duration", type: "number", default: "60", description: "Seconds for one loop of the first column. Each next column is 8s slower." },
    ],
  },
  {
    slug: "stats-grid",
    title: "Stats Grid",
    description: "Large brand-coloured numbers that count up on scroll, each with a title and a line of text.",
    category: "Sections",
    file: f("stats-grid"),
    Demo: StatsGridDemo,
    uses: ["number-ticker"],
    props: [
      { name: "items", type: "{ value: number; prefix?: string; suffix?: string; format?: Intl.NumberFormatOptions; title: ReactNode; description?: ReactNode }[]", description: "One entry per stat. The grid wraps to fit, one column on phones." },
    ],
  },
  {
    slug: "feature-cards",
    title: "Feature Cards",
    description: "A responsive grid of bordered cards with optional media, an icon, a title, text and a link row.",
    category: "Sections",
    file: f("feature-cards"),
    Demo: FeatureCardsDemo,
    dependencies: ["lucide-react"],
    props: [
      { name: "items", type: "FeatureCardItem[]", description: "Cards with title, description and optional href, linkLabel, icon, media and badge. With href the whole card is one link." },
      { name: "minCardWidth", type: "number", default: "17", description: "Minimum card width in rem before the grid wraps." },
    ],
  },
  {
    slug: "logo-cloud",
    title: "Logo Cloud",
    description: "A centered, wrapping row of muted logos under a short line of text.",
    category: "Sections",
    file: f("logo-cloud"),
    Demo: LogoCloudDemo,
    props: [
      { name: "title", type: "ReactNode", description: "Line above the logos." },
      { name: "logos", type: "ReactNode[]", description: "SVGs, images or wordmarks. Give each an accessible name." },
    ],
  },
  {
    slug: "faq-accordion",
    title: "FAQ Accordion",
    description: "Questions and answers on native details and summary. Works without JavaScript and with the keyboard.",
    category: "Sections",
    file: f("faq-accordion"),
    Demo: FaqAccordionDemo,
    dependencies: ["lucide-react"],
    props: [
      { name: "items", type: "{ question: ReactNode; answer: ReactNode }[]", description: "The questions and answers." },
      { name: "exclusive", type: "boolean", default: "true", description: "Only one answer open at a time." },
      { name: "defaultOpen", type: "number", description: "Index of the item open on first render." },
    ],
  },
  {
    slug: "cta-section",
    title: "CTA Section",
    description: "A closing call to action with a headline, text and buttons, plain or in a tinted panel.",
    category: "Sections",
    file: f("cta-section"),
    Demo: CtaSectionDemo,
    uses: ["gradient-panel"],
    props: [
      { name: "title", type: "ReactNode", description: "The headline." },
      { name: "description", type: "ReactNode", description: "Supporting line." },
      { name: "actions", type: "ReactNode", description: "Buttons or links." },
      { name: "variant", type: '"plain" | "card" | "gradient"', default: '"plain"', description: "card puts it in a tinted, rounded panel, gradient on a brand gradient." },
      { name: "align", type: '"center" | "left"', default: '"center"', description: "left puts the actions next to the text on large screens." },
    ],
  },
  {
    slug: "section-header",
    title: "Section Header",
    description: "Eyebrow, title and supporting text that open a page section, with an optional icon tile.",
    category: "Text",
    file: f("section-header"),
    Demo: SectionHeaderDemo,
    props: [
      { name: "eyebrow", type: "ReactNode", description: "Small brand-coloured label above the title." },
      { name: "icon", type: "ReactNode", description: "Icon in a raised tile above the eyebrow." },
      { name: "title", type: "ReactNode", description: "The heading." },
      { name: "description", type: "ReactNode", description: "Supporting text." },
      { name: "align", type: '"center" | "left"', default: '"center"', description: "Text alignment." },
      { name: "as", type: '"h1" | "h2" | "h3"', default: '"h2"', description: "Heading element." },
    ],
  },
  {
    slug: "word-rotate",
    title: "Word Rotate",
    description: "Cycles through words in place with a short slide. Reserves the width of the longest word so lines do not jump.",
    category: "Text",
    file: f("word-rotate"),
    Demo: WordRotateDemo,
    dependencies: ["motion"],
    props: [
      { name: "words", type: "string[]", description: "Words or short phrases shown in turn." },
      { name: "interval", type: "number", default: "2.5", description: "Seconds each word stays on screen." },
    ],
  },
  {
    slug: "gradient-panel",
    title: "Gradient Panel",
    description: "A rounded surface with a soft mesh gradient mixed from your theme colours. Five tones, light and dark.",
    category: "Layout",
    file: f("gradient-panel"),
    Demo: GradientPanelDemo,
    props: [
      { name: "tone", type: "\"brand\" | \"sky\" | \"dusk\" | \"sunset\" | \"mint\"", default: "\"brand\"", description: "Colour mix. brand is dark enough for white text, the others are backdrops for product UI." },
      { name: "soft", type: "boolean", default: "false", description: "Fades the gradient into the card colour: pale in light, quiet in dark." },
      { name: "--gradient-shade", type: "CSS variable", default: "black", description: "Colour that shades the top of brand and fade. Set it to white when the text on your primary colour is dark." },
    ],
  },
  {
    slug: "grid-frame",
    title: "Grid Frame",
    description: "Page sections between vertical guide lines, separated by hatched bands with corner handles.",
    category: "Layout",
    file: f("grid-frame"),
    Demo: GridFrameDemo,
    props: [
      { name: "className", type: "string", description: "GridFrame wraps a section. Set the padding here." },
      { name: "GridFrameDivider", type: "component", description: "The hatched band. Place it between two GridFrame sections." },
    ],
  },
  {
    slug: "foundation-grid",
    title: "Foundation Grid",
    description: "A bento of specimen cards for the foundations of a design system: colour, type, shape, icons and light and dark.",
    category: "Sections",
    file: f("foundation-grid"),
    Demo: FoundationGridDemo,
    props: [
      { name: "FoundationCard title", type: "ReactNode", description: "Name of the foundation. The specimen goes in as children." },
      { name: "FoundationCard description", type: "ReactNode", description: "One line under the title." },
      { name: "FoundationCard size", type: "\"default\" | \"wide\" | \"stretch\"", default: "\"default\"", description: "One third or two thirds of a full row. stretch is one third that fills the row on medium widths." },
      { name: "TypeSpecimen sample", type: "string", default: "\"Aa\"", description: "Large sample text." },
      { name: "TypeSpecimen styles", type: "{ name, className }[]", description: "Text styles listed under the sample." },
      { name: "IconSpecimen children", type: "ReactNode", description: "The icons to lay out." },
    ],
  },
  {
    slug: "card-bridge",
    title: "Card Bridge",
    description: "A narrow neck that joins two cards across the gap between them, so they read as one shape.",
    category: "Layout",
    file: f("card-bridge"),
    Demo: CardBridgeDemo,
    props: [
      { name: "orientation", type: "\"horizontal\" | \"vertical\"", default: "\"horizontal\"", description: "Joins cards side by side or in a stack." },
    ],
  },
  {
    slug: "connected-cards",
    title: "Connected Cards",
    description: "The steps of a process as joined cards. The open card widens and shows its points and a visual.",
    category: "Sections",
    file: f("connected-cards"),
    Demo: ConnectedCardsDemo,
    uses: ["card-bridge", "gradient-panel"],
    props: [
      { name: "items", type: "ConnectedCard[]", description: "title, description and optional points, media and tone." },
      { name: "defaultOpen", type: "number", default: "0", description: "Index of the card that starts open." },
    ],
  },
  {
    slug: "spotlight-carousel",
    title: "Spotlight Carousel",
    description: "One large open card with slim, joined neighbours on both sides. Moves on by itself and stops when someone picks a card.",
    category: "Sections",
    file: f("spotlight-carousel"),
    Demo: SpotlightCarouselDemo,
    dependencies: ["motion"],
    uses: ["card-bridge"],
    props: [
      { name: "items", type: "SpotlightItem[]", description: "title, description, media and optional tags and action. Five or more work best." },
      { name: "label", type: "string", description: "Name of the carousel for screen readers." },
      { name: "interval", type: "number", default: "7", description: "Seconds each card stays open. 0 turns off the automatic change." },
    ],
  },
  {
    slug: "selection-text",
    title: "Selection Text",
    description: "A word selected by a design-tool cursor. The box with corner handles is dragged across it once.",
    category: "Text",
    file: f("selection-text"),
    Demo: SelectionTextDemo,
    dependencies: ["motion"],
    props: [
      { name: "cursorLabel", type: "string", description: "Name on the cursor flag." },
      { name: "delay", type: "number", default: "0.5", description: "Seconds before the selection starts to draw." },
    ],
  },
  {
    slug: "template-gallery",
    title: "Template Gallery",
    description: "Template cards on a lined grid with search, a category filter and screenshots that scroll on hover.",
    category: "Sections",
    file: f("template-gallery"),
    Demo: TemplateGalleryDemo,
    uses: ["gradient-panel"],
    props: [
      { name: "items", type: "TemplateItem[]", description: "title, category, href, preview and optional label (the price), platforms ({ name, icon }[]), liveHref for the Live preview button, tone, or background for any CSS gradient." },
      { name: "filters", type: "boolean", default: "true", description: "Show the search field and the category filter." },
      { name: "cards", type: "boolean", default: "false", description: "Put each template on a card of its own. By default the picture and the text sit straight on the grid." },
      { name: "columns", type: "1 | 2 | 3", default: "3", description: "Cards beside each other on a wide screen. With fewer than three the pictures are wider than tall." },
      { name: "titleAs", type: "\"h2\" | \"h3\"", default: "\"h3\"", description: "Heading element of the card titles." },
    ],
  },
  {
    slug: "feature-tabs",
    title: "Feature Tabs",
    description: "A pill tab bar over one large card with text on the left and product UI on a gradient on the right.",
    category: "Sections",
    file: f("feature-tabs"),
    Demo: FeatureTabsDemo,
    uses: ["gradient-panel"],
    props: [
      { name: "tabs", type: "FeatureTab[]", description: "label, title, media and optional icon, description, points, action and tone." },
      { name: "label", type: "string", default: "\"Features\"", description: "Accessible name of the tab list." },
    ],
  },
  {
    slug: "feature-steps",
    title: "Feature Steps",
    description: "A feature list next to one large visual. Rows open on their own with a progress line and stop when someone picks one.",
    category: "Sections",
    file: f("feature-steps"),
    Demo: FeatureStepsDemo,
    dependencies: ["motion"],
    uses: ["gradient-panel"],
    props: [
      { name: "items", type: "FeatureStep[]", description: "title, description, media and optional icon and tone." },
      { name: "interval", type: "number", default: "6", description: "Seconds each row stays open. 0 turns off the automatic change." },
      { name: "reverse", type: "boolean", default: "false", description: "Media on the left on large screens." },
    ],
  },
  {
    slug: "comparison-table",
    title: "Comparison Table",
    description: "Your product next to the alternative in three solid columns. Stacks on phones.",
    category: "Sections",
    file: f("comparison-table"),
    Demo: ComparisonTableDemo,
    props: [
      { name: "rows", type: "{ feature, other, ours }[]", description: "One entry per compared feature." },
      { name: "otherLabel", type: "ReactNode", description: "Column heading of the alternative." },
      { name: "oursLabel", type: "ReactNode", description: "Column heading of your product." },
      { name: "featureLabel", type: "ReactNode", default: "\"Feature\"", description: "Heading of the first column." },
      { name: "caption", type: "string", description: "Accessible name of the table." },
    ],
  },
  {
    slug: "token-swatches",
    title: "Token Swatches",
    description: "Theme colours read live from CSS variables, for style guides and docs.",
    category: "Layout",
    file: f("token-swatches"),
    Demo: TokenSwatchesDemo,
    props: [
      { name: "swatches", type: "{ name: string; token: string }[]", description: "Label and CSS variable of each colour." },
    ],
  },
  {
    slug: "footer",
    title: "Footer",
    description: "A site footer with a brand block, link columns, a bottom line and an optional oversized wordmark.",
    category: "Sections",
    file: f("footer"),
    Demo: FooterDemo,
    props: [
      { name: "logo", type: "ReactNode", description: "Logo or brand." },
      { name: "description", type: "ReactNode", description: "Line under the logo." },
      { name: "columns", type: "{ title, links, extra }[]", description: "Link columns. extra is an entry after the links, e.g. a button for the cookie settings." },
      { name: "actions", type: "ReactNode", description: "Icon links or buttons." },
      { name: "bottom", type: "ReactNode", description: "Copyright and legal links." },
      { name: "wordmark", type: "ReactNode", description: "Brand name set very large at the bottom edge. Pass a logo to draw it instead of text." },
    ],
  },
  {
    slug: "ai-prompt-hero",
    title: "AI Prompt Hero",
    description: "A hero for AI products. Visitors pick a prompt, watch it run, and see what your product makes from it.",
    category: "AI",
    file: f("ai-prompt-hero"),
    Demo: AiPromptHeroDemo,
    dependencies: ["motion"],
    uses: ["prompt-input", "prompt-suggestions"],
    props: [
      { name: "title", type: "ReactNode", description: "Main headline, rendered as an h1." },
      { name: "description", type: "ReactNode", description: "Text under the headline." },
      { name: "announcement", type: "ReactNode", description: "Small pill above the headline, for example an Announcement Banner." },
      { name: "examples", type: "{ label, prompt, icon?, title?, result? }[]", default: "[]", description: "Suggestions under the prompt. Choosing one runs its prompt and shows its result. The first is shown at the start. Leave out result for a hero without the panel." },
      { name: "onSubmit", type: "(prompt: string) => void", description: "Called when a visitor sends their own prompt, for example to open sign up with it." },
      { name: "placeholder", type: "string | string[]", default: "\"Ask anything\u2026\"", description: "Placeholder of the empty prompt. Several take turns." },
      { name: "model", type: "ReactNode", description: "Slot in the prompt box, usually a Model Selector." },
      { name: "readyLabel", type: "string", default: "\"Answer ready\"", description: "Badge on a finished result." },
      { name: "workingLabel", type: "string", default: "\"Working on it\u2026\"", description: "Badge while an example runs." },
      { name: "delay", type: "number", default: "1200", description: "How long an example runs before its result appears, in milliseconds." },
    ],
  },
  {
    slug: "insight-card",
    title: "Insight Card",
    description: "One finding in a brand-coloured card, with an optional link and a progress bar made of steps.",
    category: "Dashboard",
    file: f("insight-card"),
    Demo: InsightCardDemo,
    dependencies: ["lucide-react"],
    props: [
      { name: "children", type: "ReactNode", description: "The finding, in a sentence or two." },
      { name: "label", type: "string", default: "\"Insight\"", description: "Text of the pill at the top." },
      { name: "icon", type: "ReactNode", default: "<Star />", description: "Icon in the pill." },
      { name: "href", type: "string", description: "Shows a round arrow link at the top right." },
      { name: "linkLabel", type: "string", default: "\"Open insight\"", description: "Accessible name of the arrow link." },
      { name: "progress", type: "{ label: string; value: number; max: number }", description: "Progress at the bottom, one bar per step." },
    ],
  },
  {
    slug: "prompt-input",
    title: "Prompt Input",
    description: "The composer of an AI chat. It grows with the text, takes files, voice and a Think mode, and lights up its border while the answer streams.",
    category: "AI",
    file: f("prompt-input"),
    Demo: PromptInputDemo,
    dependencies: ["lucide-react", "motion"],
    props: [
      { name: "value / defaultValue", type: "string", description: "Text, controlled or uncontrolled." },
      { name: "onValueChange", type: "(value: string) => void", description: "Called on every change, and with an empty string after a prompt is sent." },
      { name: "onSubmit", type: "(value: string) => void", description: "Called with the trimmed text on Enter or the send button. Shift + Enter adds a line." },
      { name: "generating", type: "boolean", default: "false", description: "The answer is streaming: the border lights up and send becomes stop." },
      { name: "onStop", type: "() => void", description: "Called by the stop button." },
      { name: "placeholder", type: "string | string[]", default: '"Ask anything…"', description: "Pass several and they take turns while the field is empty." },
      { name: "label", type: "string", default: '"Prompt"', description: "Accessible name of the text field." },
      { name: "onAttach", type: "(files: File[]) => void", description: "Shows the attach button. Called with the picked files." },
      { name: "accept", type: "string", description: "File types the attach button accepts." },
      { name: "thinking", type: "boolean", default: "false", description: "Whether Think mode is on." },
      { name: "onThinkingChange", type: "(thinking: boolean) => void", description: "Shows the Think toggle. Called with the new state." },
      { name: "listening", type: "boolean", default: "false", description: "Whether the microphone is on. The icon becomes a waveform." },
      { name: "onListeningChange", type: "(listening: boolean) => void", description: "Shows the voice button. Called with the new state; recording is up to you." },
      { name: "model", type: "ReactNode", description: "Slot before the voice button, usually a Model Selector." },
      { name: "maxHeight", type: "number", default: "240", description: "Tallest the text field grows before it scrolls, in pixels." },
      { name: "inputRef", type: "Ref<HTMLTextAreaElement>", description: "Ref to the textarea, for example to focus it after a suggestion." },
    ],
  },
  {
    slug: "model-selector",
    title: "Model Selector",
    description: "A compact button that shows the current AI model and opens a menu with names, short descriptions and badges. Works from the keyboard.",
    category: "AI",
    file: f("model-selector"),
    Demo: ModelSelectorDemo,
    dependencies: ["@base-ui/react", "lucide-react", "motion"],
    props: [
      { name: "models", type: "{ id, name, description?, badge?, disabled? }[]", description: "The models to choose from." },
      { name: "value / defaultValue", type: "string", description: "Id of the selected model, controlled or uncontrolled. Defaults to the first model." },
      { name: "onValueChange", type: "(id: string) => void", description: "Called with the id of the chosen model." },
      { name: "label", type: "string", default: '"Model"', description: "Heading of the menu." },
      { name: "onMore", type: "() => void", description: "Shows a last row that opens your full list of models." },
      { name: "moreLabel", type: "string", default: '"More models"', description: "Text of the last row." },
      { name: "side", type: '"top" | "bottom"', default: '"bottom"', description: "Side the menu opens on. It flips when there is no room." },
      { name: "align", type: '"start" | "center" | "end"', default: '"end"', description: "Edge of the button the menu lines up with." },
    ],
  },
  {
    slug: "prompt-suggestions",
    title: "Prompt Suggestions",
    description: "Prompt starters that arrive one after another under an AI composer, as wrapping pills or full-width rows.",
    category: "AI",
    file: f("prompt-suggestions"),
    Demo: PromptSuggestionsDemo,
    dependencies: ["motion"],
    props: [
      { name: "suggestions", type: "{ label, prompt?, icon? }[]", description: "The starters. prompt is the text to send; it defaults to the label." },
      { name: "onSelect", type: "(prompt: string, suggestion) => void", description: "Called with the prompt of the chosen suggestion." },
      { name: "variant", type: '"chip" | "row"', default: '"chip"', description: "Pills that wrap, or full-width rows." },
    ],
  },
  {
    slug: "open-in-ai",
    title: "Open in AI",
    description: "A split button that opens a ready prompt in Claude, Codex, Antigravity or Grok Bot, with a menu and a copy action.",
    category: "AI",
    file: f("open-in-ai"),
    Demo: OpenInAiDemo,
    uses: ["brand-logos"],
    dependencies: ["@base-ui/react", "lucide-react"],
    props: [
      { name: "prompt", type: "string", description: "Text the visitor starts the chat with." },
      { name: "tools", type: "{ name, href, icon? }[]", default: "Claude, Codex, Antigravity, Grok Bot", description: "The first is the main button, all of them are in the menu. {prompt} in href is replaced by the encoded prompt." },
      { name: "label", type: "string", default: '"Open with"', description: "Text before the name of the tool." },
      { name: "copyLabel", type: "string", default: '"Copy prompt"', description: "Text of the row that copies the prompt." },
      { name: "onCopied", type: "() => void", description: "Called after the prompt was copied." },
    ],
  },
  {
    slug: "brand-logos",
    title: "Brand Logos",
    description: "Logos of Claude, Codex, Antigravity, Grok, Figma and React in their own colours, and GitHub, Google, Apple, X and Product Hunt in one colour, for buttons and lists that link to them.",
    category: "AI",
    file: f("brand-logos"),
    Demo: BrandLogosDemo,
    props: [
      { name: "ClaudeLogo / CodexLogo / AntigravityLogo / GrokLogo / FigmaLogo / ReactLogo / GitHubLogo / GoogleLogo / AppleLogo / XLogo / ProductHuntLogo", type: "component", description: "An svg that is as large as the text around it. Set another size with a class such as size-8." },
    ],
  },
  {
    slug: "preview-frame",
    title: "Preview Frame",
    description: "Shows a page of your site at desktop, tablet and phone width, with colour schemes, light or dark, replay and full screen.",
    category: "Layout",
    file: f("preview-frame"),
    Demo: PreviewFrameDemo,
    dependencies: ["@base-ui/react", "lucide-react"],
    props: [
      { name: "src", type: "string", description: "Address of the page to show. It must be on your own site. Put data-preview on the element that sets the height." },
      { name: "title", type: "string", description: "Name of the page for screen readers." },
      { name: "devices", type: "{ name, width?, maxHeight?, icon }[]", default: "Desktop, Tablet, Phone", description: "Screen sizes to choose from. Wide pages are scaled down to fit." },
      { name: "schemes", type: "{ id, name, color, palette? }[]", default: "[]", description: "Colour schemes in the menu. palette is the strip next to the name. The id is set as data-scheme on the html element of the page." },
      { name: "scheme", type: "string", description: "Id of the selected scheme when controlled." },
      { name: "onSchemeChange", type: "(id: string) => void", description: "Called with the id of the chosen scheme." },
      { name: "dark", type: "boolean", default: "false", description: "Whether the page is dark. The toolbar can change it." },
      { name: "minHeight", type: "number", default: "352", description: "Shortest the page gets, in pixels." },
      { name: "maxHeight", type: "number", description: "Tallest the page gets on a phone before a screen size is picked, in pixels. Without it the page is shown in full." },
    ],
  },
  {
    slug: "topbar",
    title: "Topbar",
    description: "The top row of an app: the page title on the left, search, notifications and the account on the right. Below lg the search turns into an icon that opens into a field.",
    category: "Dashboard",
    file: f("topbar"),
    Demo: TopbarDemo,
    dependencies: ["@base-ui/react", "lucide-react"],
    uses: ["avatar"],
    props: [
      { name: "title", type: "ReactNode", description: "Name of the page." },
      { name: "titleAs", type: "\"h1\" | \"h2\"", default: "\"h1\"", description: "Heading level of the title." },
      { name: "leading", type: "ReactNode", description: "Element before the title, e.g. a SidebarTrigger." },
      { name: "TopbarSearch", type: "component", description: "Search field. Takes every input prop." },
      { name: "TopbarMenu", type: "component", description: "Icon button that opens a panel. Props: label, icon, dot, children." },
      { name: "TopbarUser", type: "component", description: "The signed-in user with a panel. Props: name, avatar, children." },
    ],
  },
  {
    slug: "pagination",
    title: "Pagination",
    description: "Page numbers with arrows for a table or a list. Long ranges get gaps, and on phones the numbers turn into 2 / 8. Fits the footer of a Data Table.",
    category: "Dashboard",
    file: f("pagination"),
    Demo: PaginationDemo,
    dependencies: ["lucide-react"],
    props: [
      { name: "page", type: "number", description: "Current page, starting at 1." },
      { name: "pageCount", type: "number", description: "How many pages there are." },
      { name: "onPageChange", type: "(page: number) => void", description: "Called with the new page." },
      { name: "summary", type: "ReactNode", description: "Text on the left, e.g. 1 to 9 of 48." },
    ],
  },
  {
    slug: "profile-card",
    title: "Profile Card",
    description: "A person at a glance: picture or initials, name, quick links, a list of facts and one button. Made for the side of a customer table.",
    category: "Dashboard",
    file: f("profile-card"),
    Demo: ProfileCardDemo,
    uses: ["avatar"],
    props: [
      { name: "name", type: "string", description: "Name, also used for the initials." },
      { name: "description", type: "ReactNode", description: "Line under the name." },
      { name: "avatar", type: "string", description: "Image URL. Initials are shown when missing." },
      { name: "titleAs", type: "\"h2\" | \"h3\"", default: "\"h3\"", description: "Heading level of the name." },
      { name: "links", type: "ReactNode", description: "Quick links under the name. Use ProfileCardLink." },
      { name: "details", type: "{ label: string; value: ReactNode }[]", description: "Facts, one per line." },
      { name: "action", type: "ReactNode", description: "Button at the bottom, full width." },
    ],
  },
  {
    slug: "modal",
    title: "Modal",
    description: "A dialog in the middle of the page with a title, a text and its own buttons. Keeps the focus inside and closes with Escape or a click outside.",
    category: "Dashboard",
    file: f("modal"),
    Demo: ModalDemo,
    dependencies: ["@base-ui/react", "lucide-react"],
    props: [
      { name: "open", type: "boolean", description: "Whether the dialog is open." },
      { name: "onOpenChange", type: "(open: boolean) => void", description: "Called when the visitor closes it." },
      { name: "title", type: "ReactNode", description: "Heading, read when it opens." },
      { name: "description", type: "ReactNode", description: "Line under the heading." },
      { name: "children", type: "ReactNode", description: "Content." },
      { name: "footer", type: "ReactNode", description: "Buttons at the bottom. They stack on phones." },
    ],
  },
  {
    slug: "input",
    title: "Input",
    description: "A text field with a label, a hint and an error message that screen readers link to the field.",
    category: "Dashboard",
    file: f("input"),
    Demo: InputDemo,
    props: [
      { name: "label", type: "string", description: "Label above the field." },
      { name: "hint", type: "ReactNode", description: "Help under the field." },
      { name: "error", type: "ReactNode", description: "Error under the field. Marks the field as invalid." },
      { name: "...props", type: "input props", description: "Every prop of an input, e.g. type, name and required." },
    ],
  },
  {
    slug: "auth-panel",
    title: "Auth Panel",
    description: "The picture side of a sign-in page: soft circles that drift on the brand colour, a card of your product and one promise. Put it next to an Auth Form.",
    category: "Sections",
    file: f("auth-panel"),
    Demo: AuthPanelDemo,
    props: [
      { name: "title", type: "ReactNode", description: "The promise at the bottom." },
      { name: "description", type: "ReactNode", description: "Line under it." },
      { name: "titleAs", type: "\"h2\" | \"h3\"", default: "\"h2\"", description: "Heading level of the title." },
      { name: "children", type: "ReactNode", description: "A card of your product. It is a picture only, so visitors cannot reach it." },
    ],
  },
  {
    slug: "icon-link",
    title: "Icon Link",
    description: "A round icon link that opens to show its name on hover and focus.",
    category: "Buttons",
    file: f("icon-link"),
    Demo: IconLinkDemo,
    props: [
      { name: "label", type: "string", description: "Name of the link. It opens next to the icon and is always read by screen readers." },
      { name: "icon", type: "ReactNode", description: "An SVG icon or logo." },
    ],
  },
  {
    slug: "image-gallery",
    title: "Image Gallery",
    description: "One large picture with arrows, and a row of thumbnails to choose from.",
    category: "Layout",
    file: f("image-gallery"),
    Demo: ImageGalleryDemo,
    dependencies: ["lucide-react"],
    props: [
      { name: "items", type: "{ title, content }[]", description: "content is an image or anything else that fills the frame. title names its thumbnail for screen readers." },
    ],
  },
  {
    slug: "product-hero",
    title: "Product Hero",
    description: "Opens the page of one product: name, text and buttons on a soft gradient, with a screenshot that runs off the edge.",
    category: "Sections",
    file: f("product-hero"),
    Demo: ProductHeroDemo,
    dependencies: ["lucide-react"],
    uses: ["gradient-panel"],
    props: [
      { name: "title", type: "ReactNode", description: "Name of the product, as the h1 of the page." },
      { name: "description", type: "ReactNode", description: "Text under the title." },
      { name: "breadcrumb", type: "{ label, href? }[]", description: "Path to this page. The last one needs no href." },
      { name: "actions", type: "ReactNode", description: "Buttons and links under the text. One main button works best." },
      { name: "media", type: "ReactNode", description: "Screenshot that fills the frame from its top left corner." },
      { name: "tone", type: "GradientTone", default: "\"sky\"", description: "Tone of the soft gradient behind it all." },
      { name: "background", type: "string", description: "Any CSS background to use instead of a tone." },
    ],
  },
  {
    slug: "offer-card",
    title: "Offer Card",
    description: "Price, buttons and what is included, in one card beside the pictures of a product.",
    category: "Sections",
    file: f("offer-card"),
    Demo: OfferCardDemo,
    props: [
      { name: "title", type: "ReactNode", description: "The price, or a word like Free." },
      { name: "note", type: "ReactNode", description: "One line under the price." },
      { name: "platforms", type: "{ name, icon }[]", description: "What it is available for, as round icons." },
      { name: "actions", type: "ReactNode", description: "Buttons, stacked at full width." },
      { name: "features", type: "{ icon, title, description? }[]", description: "What you get." },
    ],
  },
  {
    slug: "preview-marquee",
    title: "Preview Marquee",
    description: "Rows of live preview cards that move on their own and stop while you point at them.",
    category: "Sections",
    file: f("preview-marquee"),
    Demo: PreviewMarqueeDemo,
    dependencies: ["lucide-react"],
    props: [
      { name: "items", type: "{ title, href, preview }[]", description: "preview is a live component or an image. It is made smaller until it fits." },
      { name: "rows", type: "number", default: "2 from ten items on", description: "Number of rows. Every second one moves the other way." },
      { name: "secondsPerCard", type: "number", default: "6", description: "Seconds a card needs to move by its own width." },
      { name: "previewWidth", type: "number", default: "640", description: "Width in pixels that a preview is laid out at before it is made smaller." },
    ],
  },
  {
    slug: "preview-window",
    title: "Preview Window",
    description: "A live section or page as a small window on a soft gradient. It makes itself smaller to fit and cannot be clicked.",
    category: "Layout",
    file: f("preview-window"),
    Demo: PreviewWindowDemo,
    uses: ["gradient-panel"],
    props: [
      { name: "children", type: "ReactNode", description: "A live section or page. Short ones sit in the middle, tall ones run off the bottom edge." },
      { name: "sheets", type: "number", default: "0", description: "Empty windows behind the first one, to show that there are more versions." },
      { name: "tone", type: "GradientTone", default: '"sky"', description: "Backdrop, shown as a soft version of the tone." },
      { name: "pageWidth", type: "number", default: "1280", description: "Width in pixels that the content is laid out at on wide screens. 720 without a window." },
      { name: "framed", type: "boolean", default: "true", description: "Turn it off for a single component. It then stands in the middle without a window and is made smaller only when it does not fit." },
    ],
  },
  {
    slug: "tab-links",
    title: "Tab Links",
    description: "Tabs that are links to pages, in one row that scrolls sideways on small screens.",
    category: "Buttons",
    file: f("tab-links"),
    Demo: TabLinksDemo,
    props: [
      { name: "label", type: "string", description: "Name of the navigation, for screen readers." },
      { name: "groups", type: "{ label, href }[][]", description: "Links in groups. A thin line stands between two groups." },
      { name: "current", type: "string", description: "Address of the page that is open. Its tab is underlined and scrolled into view." },
      { name: "linkAs", type: "ElementType", default: '"a"', description: "Element used for the links, e.g. next/link." },
    ],
  },
  {
    slug: "block-gallery",
    title: "Block Gallery",
    description: "Live preview cards on a lined grid in named groups, with a search field and a category filter.",
    category: "Sections",
    file: f("block-gallery"),
    Demo: BlockGalleryDemo,
    dependencies: ["lucide-react"],
    uses: ["grid-frame", "preview-window"],
    props: [
      { name: "groups", type: "BlockGalleryGroup[]", description: "title, optional description and id, and items with title, label, badge, href, preview and keywords for the search." },
      { name: "searchLabel", type: "string", default: '"Search blocks"', description: "Placeholder and name of the search field." },
      { name: "framed", type: "boolean", default: "true", description: "Turn it off for single components: they stand on the gradient without a window." },
      { name: "linkAs", type: "ElementType", default: '"a"', description: "Element used for the links, e.g. next/link." },
    ],
  },
  {
    slug: "theme-wall",
    title: "Theme Wall",
    description: "A wall of your components with colour buttons above it. One click changes the theme tokens, the new colour opens in a circle, and every component follows. Visitors can also try their own brand colour.",
    category: "Sections",
    file: f("theme-wall"),
    Demo: ThemeWallDemo,
    dependencies: ["lucide-react"],
    props: [
      { name: "schemes", type: "{ id, name, palette, light, dark }[]", description: "Colours to choose from. light and dark hold the theme tokens to change, e.g. --primary. Leave both empty for your own theme. palette is the strip on the button." },
      { name: "defaultScheme", type: "string", description: "Id of the colour shown first. Defaults to the first scheme." },
      { name: "custom", type: "boolean", default: "false", description: "Adds a colour picker that builds a full scheme from one colour." },
      { name: "customLabel", type: "string", default: '"Your colour"', description: "Text on the colour picker." },
      { name: "label", type: "string", default: '"Colour"', description: "Accessible name of the colour buttons." },
      { name: "children", type: "ReactNode", description: "The columns. They show your components as a picture, so visitors cannot focus or click them." },
      { name: "ThemeWallColumn", type: "component", description: "One column. The wall shows one to four next to each other, depending on its width." },
      { name: "schemeFromColor", type: "(hex: string) => { palette, light, dark }", description: "Builds a scheme from a #rrggbb colour, with readable text on it." },
    ],
  },
  {
    slug: "theme-menu",
    title: "Theme Menu",
    description: "A button that changes the colours of your whole site. The new theme opens in a circle, the choice is remembered, and the menu can hold the light and dark switch too.",
    category: "Buttons",
    file: f("theme-menu"),
    Demo: ThemeMenuDemo,
    dependencies: ["@base-ui/react", "lucide-react"],
    props: [
      { name: "schemes", type: "{ id, name, color, palette?, light?, dark? }[]", description: "Themes to choose from. light and dark hold the theme tokens to change, e.g. --primary. Leave them out for your own theme. The first one is active until the visitor picks another." },
      { name: "storageKey", type: "string", default: '"color-scheme"', description: "Key in localStorage that keeps the choice." },
      { name: "label", type: "string", default: '"Theme"', description: "Accessible name of the button and the menu." },
      { name: "icon", type: "ReactNode", description: "Icon for a small square button. Without it the button shows the colour and the name of the theme." },
      { name: "mode", type: "string", description: "Active mode, light or dark, e.g. resolvedTheme from next-themes. Used together with onModeChange." },
      { name: "onModeChange", type: '(mode: "light" | "dark") => void', description: "Adds a light and dark switch to the menu. Pass e.g. setTheme from next-themes." },
      { name: "useScheme", type: "() => string", description: "Hook with the id of the chosen theme, for parts that need more than colours, such as screenshots." },
      { name: "suppressHydrationWarning", type: "on <html>", description: "Set it on your html element, because the choice is restored there before React starts." },
    ],
  },
  {
    slug: "list-card",
    title: "List Card",
    description: "A titled card with a short list, such as latest customers, best sellers or transactions. Plain, or in the brand colour for the one list that matters most.",
    category: "Dashboard",
    file: f("list-card"),
    Demo: ListCardDemo,
    props: [
      { name: "title", type: "ReactNode", description: "Card title." },
      { name: "action", type: "ReactNode", description: "Top right slot, e.g. a See all link." },
      { name: "highlight", type: "boolean", default: "false", description: "Shows the card in the brand colour. Set --highlight-image to give it a gradient." },
      { name: "ListItem", type: "component", description: "One row. Props: title, subtitle, media (left), value (right), tone (default | positive | negative) for the value." },
      { name: "ListItemMedia", type: "component", description: "Rounded square for an icon or a product image. For people, use Avatar." },
    ],
  },
  {
    slug: "world-map-card",
    title: "World Map Card",
    description: "A dotted world map in a card, for sessions, users or sales by country. Highlighted countries fade in one after another. Pure SVG, no map library.",
    category: "Dashboard",
    file: f("world-map-card"),
    Demo: WorldMapCardDemo,
    props: [
      { name: "title", type: "ReactNode", description: "Card title." },
      { name: "countries", type: "{ code: string; label: string; value?: string }[]", description: "Countries to highlight. code is the two-letter ISO code, e.g. US. label and value show when you point at the country and are read by screen readers." },
      { name: "caption", type: "ReactNode", description: "Small line under the map." },
      { name: "action", type: "ReactNode", description: "Top right slot." },
      { name: "WorldMap", type: "component", description: "The map without the card. Props: countries." },
    ],
  },
];

export const getComponent = (slug: string) => components.find((c) => c.slug === slug);

/** The components grouped by category, sorted by title inside each group. */
/** Section components are shown under /blocks (see section-pages.ts), the rest in the docs. */
export const partCount = components.filter((c) => c.category !== "Sections").length;

export const componentGroups = [...new Set(components.map((c) => c.category))]
  .sort((a, b) => (categoryOrder.indexOf(a) + 1 || 99) - (categoryOrder.indexOf(b) + 1 || 99))
  .map((category) => ({
    category,
    items: components.filter((c) => c.category === category).sort((a, b) => a.title.localeCompare(b.title)),
  }));

export const partGroups = componentGroups.filter((group) => group.category !== "Sections");
