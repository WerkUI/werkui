const id = "G-EGGP4GK8SG";
const disabled = `ga-disable-${id}`;

type AnalyticsWindow = Window & { dataLayer?: unknown[]; [flag: `ga-disable-${string}`]: boolean | undefined };

/** Only the real site is counted, not localhost and not the previews on Vercel. */
const isLive = () => process.env.NODE_ENV === "production" && window.location.hostname === "www.werkui.com";

/** Loads Google Analytics. Call it only after the visitor accepted. Page changes are counted by the enhanced measurement of the property, so nothing else sends page views. */
export function startGoogleAnalytics() {
  if (!isLive()) return;
  const page = window as unknown as AnalyticsWindow;
  if (page.dataLayer) return;
  page[disabled] = false;
  const layer: unknown[] = (page.dataLayer = []);
  // Google reads the arguments object itself. An array would be ignored.
  const gtag: (...args: unknown[]) => void = function () {
    // eslint-disable-next-line prefer-rest-params
    layer.push(arguments);
  };
  gtag("js", new Date());
  gtag("config", id);
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.append(script);
}

/** Drops what Google has queued but not sent yet. It sends events in groups, a few seconds late and when the page closes. */
function dropQueuedEvents() {
  const send = window.fetch;
  window.fetch = (input, init) => {
    const url = input instanceof Request ? input.url : String(input);
    return /\.google-analytics\.com|\.analytics\.google\.com/.test(url) ? Promise.resolve(new Response(null, { status: 204 })) : send(input, init);
  };
  navigator.sendBeacon = () => true;
}

/** Stops the measurement and deletes its cookies. A loaded script cannot be removed, so the page is then opened again without it. */
export function stopGoogleAnalytics() {
  if (!isLive()) return;
  const page = window as unknown as AnalyticsWindow;
  const running = Boolean(page.dataLayer);
  page[disabled] = true;
  if (running) dropQueuedEvents();
  const host = window.location.hostname;
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (name !== "_ga" && !name.startsWith("_ga_")) continue;
    for (const domain of ["", `; domain=${host}`, `; domain=${host.replace(/^www\./, "")}`]) {
      document.cookie = `${name}=; path=/; max-age=0${domain}`;
    }
  }
  if (running) window.location.reload();
}
