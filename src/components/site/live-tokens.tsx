"use client";

import { useSyncExternalStore } from "react";
import { choiceFromParams, choiceTokens } from "@/lib/theme-choices";

const noSubscription = () => () => {};
const css = (selector: string, tokens: Record<string, string>) => `${selector}{${Object.entries(tokens).map(([name, value]) => `${name}:${value}`).join(";")}}`;

function read() {
  const tokens = choiceTokens(choiceFromParams(new URLSearchParams(location.search)));
  return tokens ? css(":root:root:root", tokens.light) + css(".dark:root:root:root", tokens.dark) : "";
}

/** Colour, corners and font picked beside the live preview. The full screen button passes them in the address. */
export function LiveTokens() {
  const rules = useSyncExternalStore(noSubscription, read, () => "");
  return rules ? <style dangerouslySetInnerHTML={{ __html: rules }} /> : null;
}
