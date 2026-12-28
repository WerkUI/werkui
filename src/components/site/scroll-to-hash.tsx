"use client";

import { useEffect } from "react";

/**
 * Goes to the element named in the address and stays there while the previews above it load and grow.
 * It lets go as soon as the visitor scrolls, clicks or types.
 */
export function ScrollToHash() {
  useEffect(() => {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!target) return;
    const observer = new ResizeObserver(() => target.scrollIntoView());
    observer.observe(document.body);
    const stop = () => observer.disconnect();
    const events = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
    events.forEach((name) => window.addEventListener(name, stop, { once: true, passive: true }));
    const timer = setTimeout(stop, 5000);
    return () => {
      stop();
      clearTimeout(timer);
      events.forEach((name) => window.removeEventListener(name, stop));
    };
  }, []);
  return null;
}
