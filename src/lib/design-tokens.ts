import { readFileSync } from "node:fs";
import path from "node:path";

// Read from the theme itself, so the numbers on the site are always the real ones.
const css = readFileSync(path.join(process.cwd(), "src", "app", "globals.css"), "utf8");
const names = (kind: string) => [...new Set([...css.matchAll(new RegExp(`^  --${kind}-([\\w-]+):`, "gm"))].map((match) => match[1]))];

export const colorTokens = names("color").reverse();
/** Every token a WerkUI theme defines: colours, corner sizes, fonts and animations. */
export const tokenCount = colorTokens.length + names("radius").length + names("font").length + names("animate").length;
