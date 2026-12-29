/** The visitor's answer to the cookie banner, kept in the local storage of the browser. */
export type Consent = "accepted" | "declined";

const key = "cookie-consent";
const listeners = new Set<() => void>();
// Used when the browser does not allow local storage: the answer then holds until the page is closed.
let memory: Consent | null = null;
let settingsOpen = false;

const notify = () => listeners.forEach((listener) => listener());

export function readConsent(): Consent | null {
  try {
    const saved = localStorage.getItem(key);
    return saved === "accepted" || saved === "declined" ? saved : memory;
  } catch {
    return memory;
  }
}

export function saveConsent(consent: Consent) {
  memory = consent;
  settingsOpen = false;
  try {
    localStorage.setItem(key, consent);
  } catch {}
  notify();
}

export const readSettingsOpen = () => settingsOpen;

/** Shows the banner again, from the link in the footer. */
export function openCookieSettings() {
  settingsOpen = true;
  notify();
}

export function subscribeConsent(listener: () => void) {
  const other = (event: StorageEvent) => {
    // Another tab changed the answer. A null key means that everything was cleared.
    if (event.key !== key && event.key !== null) return;
    memory = null;
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", other);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", other);
  };
}
