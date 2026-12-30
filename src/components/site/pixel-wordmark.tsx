"use client";

import { FlickerGrid } from "@/registry/werkui/flicker-grid";
import { logoRows, logoShades } from "./werkui-logo";

// The letters of the logo on a grid eight times finer than the one of "UI". Drawn from the path in werkui-logo.tsx.
const letters = [
  "..................................................................................................................................................................................",
  "...................................................................................................................................................X..............................",
  ".................................................................................................................................................XXXX.............................",
  "..............................................................................................................................................XXXXXXX.............................",
  "...........................................................................................................................................XXXXXXXXXX.............................",
  ".......................................................................................................................................XXXXXXXXXXXXXX.............................",
  ".....................................................................................................................................XXXXXXXXXXXXXXXX.............................",
  ".....................................................................................................................................XXXXXXXXXXXXXXXX.............................",
  ".......................................................................................................................................XXXXXXXXXXXXXX.............................",
  "........................................................................................................................................XXXXXXXXXXXXX.............................",
  ".........................................................................................................................................XXXXXXXXXXXX.............................",
  ".........................................................................................................................................XXXXXXXXXXXX.............................",
  ".........................................................................................................................................XXXXXXXXXXXX.............................",
  ".........................................................................................................................................XXXXXXXXXXXX.............................",
  ".........................................................................................................................................XXXXXXXXXXXX.............................",
  ".........................................................................................................................................XXXXXXXXXXXX.............................",
  ".........................................................................................................................................XXXXXXXXXXXX.............................",
  ".........................................................................................................................................XXXXXXXXXXXX.............................",
  ".........................................................................................................................................XXXXXXXXXXXX.............................",
  ".........................................................................................................................................XXXXXXXXXXXX.............................",
  ".........................................................................................................................................XXXXXXXXXXXX.............................",
  ".........................................................................................................................................XXXXXXXXXXXX.............................",
  ".........................................................................................................................................XXXXXXXXXXXX.............................",
  ".................................................................................................................X.......................XXXXXXXXXXXX.............................",
  "XXXXXXXXXXXXXXXXXX...XXXXXXXXXXXXXXXXXXXX..........XXXXXXXXXXX.................XXXX............................XXXX.........XXX..........XXXXXXXXXXXX.............................",
  "XXXXXXXXXXXXXXXXXXX..XXXXXXXXXXXXXXXXXXXX.........XXXXXXXXXXXX.............XXXXXXXXXXXX......................XXXXXX......XXXXXXXXX.......XXXXXXXXXXXX.........XXXXXXXXXXXXXXXXXX..",
  "XXXXXXXXXXXXXXXXXXX..XXXXXXXXXXXXXXXXXXXX..........XXXXXXXXXXX...........XXXXXXXXXXXXXXXX.................XXXXXXXXX.....XXXXXXXXXX.......XXXXXXXXXXXX........XXXXXXXXXXXXXXXXXX...",
  "...XXXXXXXXXXXXXXX......XXXXXXXXXXXXXXX............XXXXXXXX............XXXXXXXXXXXXXXXXXXX.............XXXXXXXXXXXX...XXXXXXXXXXXXX......XXXXXXXXXXXX........XXXXXXXXXXXXXXXX.....",
  ".....XXXXXXXXXXXXX........XXXXXXXXXXXXX............XXXXXXX............XXXXXXX......XXXXXXXX.........XXXXXXXXXXXXXXX..XXXXXXXXXXXXXX......XXXXXXXXXXXX...........XXXXXXXXXX........",
  ".....XXXXXXXXXXXXX.........XXXXXXXXXXXX............XXXXXX............XXXXXXX........XXXXXXXX.......XXXXXXXXXXXXXXX..XXXXXXXXXXXXXXX......XXXXXXXXXXXX...........XXXXXXXX..........",
  "......XXXXXXXXXXXX.........XXXXXXXXXXXX...........XXXXXX............XXXXXXX..........XXXXXXXX.......XXXXXXXXXXXXXX..XXXXXXXXXXXXXX.......XXXXXXXXXXXX...........XXXXXXX...........",
  ".......XXXXXXXXXXX..........XXXXXXXXXXX...........XXXXX............XXXXXXX...........XXXXXXXX........XXXXXXXXXXXXXXXXXXXXXXXXXXXXX.......XXXXXXXXXXXX..........XXXXXX.............",
  ".......XXXXXXXXXXX..........XXXXXXXXXXX...........XXXXX...........XXXXXXXX............XXXXXXXX........XXXXXXXXXXXXXXXXXXXXXXXXXXX........XXXXXXXXXXXX.........XXXXX...............",
  "........XXXXXXXXXX..........XXXXXXXXXXX..........XXXXXX...........XXXXXXXX............XXXXXXXX.........XXXXXXXXXXXXX......XXXXXX.........XXXXXXXXXXXX........XXXXX................",
  "........XXXXXXXXXX..........XXXXXXXXXXXX.........XXXXX...........XXXXXXXX............XXXXXXXXX.........XXXXXXXXXXXX..........XX..........XXXXXXXXXXXX.......XXXXX.................",
  ".........XXXXXXXXXX.........XXXXXXXXXXXX.........XXXXX...........XXXXXXXXX.........XXXXXXXXXXX.........XXXXXXXXXXXX......................XXXXXXXXXXXX......XXXX...................",
  ".........XXXXXXXXXX........XXXXXXXXXXXXX.........XXXXX..........XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.........XXXXXXXXXXX.......................XXXXXXXXXXXX.....XXXX....................",
  ".........XXXXXXXXXX........XXXXXXXXXXXXX........XXXXX...........XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.........XXXXXXXXXXX.......................XXXXXXXXXXXX....XXXX.....................",
  "..........XXXXXXXXX........XXXXXXXXXXXXX........XXXXX..........XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX..........XXXXXXXXXXX.......................XXXXXXXXXXXX...XXXXX.....................",
  "..........XXXXXXXXXX......XXXXXXXXXXXXXXX.......XXXXX..........XXXXXXXXXX..............................XXXXXXXXXXX.......................XXXXXXXXXXXX..XXXXXXX....................",
  "..........XXXXXXXXXX......XXXXXXXXXXXXXXX......XXXXX...........XXXXXXXXXX..............................XXXXXXXXXXX.......................XXXXXXXXXXXX.XXXXXXXX....................",
  "...........XXXXXXXXX......XXXXX.XXXXXXXXX......XXXXX...........XXXXXXXXX...............................XXXXXXXXXXX.......................XXXXXXXXXXXXXXXXXXXXXX...................",
  "...........XXXXXXXXX.....XXXXX..XXXXXXXXX......XXXXX...........XXXXXXXXX...............................XXXXXXXXXXX.......................XXXXXXXXXXXXXXXXXXXXXXX..................",
  "...........XXXXXXXXX.....XXXXX...XXXXXXXX.....XXXXX............XXXXXXXXX...............................XXXXXXXXXXX.......................XXXXXXXXXXXXXXXXXXXXXXXX.................",
  "............XXXXXXXXX....XXXXX...XXXXXXXXX....XXXXX............XXXXXXXXXX..............................XXXXXXXXXXX.......................XXXXXXXXXXXX.XXXXXXXXXXX.................",
  "............XXXXXXXXX....XXXX....XXXXXXXXX....XXXXX............XXXXXXXXXX..............................XXXXXXXXXXX.......................XXXXXXXXXXXX..XXXXXXXXXXX................",
  ".............XXXXXXXX...XXXXX.....XXXXXXXX...XXXXX.............XXXXXXXXXX..............................XXXXXXXXXXX.......................XXXXXXXXXXXX...XXXXXXXXXXX...............",
  ".............XXXXXXXX...XXXXX.....XXXXXXXX...XXXXX.............XXXXXXXXXXX.............................XXXXXXXXXXX.......................XXXXXXXXXXXX...XXXXXXXXXXXX..............",
  ".............XXXXXXXX...XXXX......XXXXXXXX...XXXXX.............XXXXXXXXXXX.............................XXXXXXXXXXX.......................XXXXXXXXXXXX....XXXXXXXXXXXX.............",
  "..............XXXXXXXX.XXXXX.......XXXXXXXX.XXXXX...............XXXXXXXXXXX............................XXXXXXXXXXX.......................XXXXXXXXXXXX.....XXXXXXXXXXX.............",
  "..............XXXXXXXX.XXXXX.......XXXXXXXX.XXXXX...............XXXXXXXXXXXX................XX.........XXXXXXXXXXX.......................XXXXXXXXXXXX......XXXXXXXXXXX............",
  "..............XXXXXXXX.XXXX.........XXXXXXX.XXXXX...............XXXXXXXXXXXXX.............XXXX.........XXXXXXXXXXX.......................XXXXXXXXXXXX......XXXXXXXXXXXX...........",
  "...............XXXXXXXXXXXX.........XXXXXXXXXXXX.................XXXXXXXXXXXXX..........XXXXXX.........XXXXXXXXXXX.......................XXXXXXXXXXXX.......XXXXXXXXXXXX..........",
  "...............XXXXXXXXXXXX.........XXXXXXXXXXXX.................XXXXXXXXXXXXXXXX....XXXXXXXX..........XXXXXXXXXXX.......................XXXXXXXXXXXX........XXXXXXXXXXXX.........",
  "................XXXXXXXXXX...........XXXXXXXXXXX..................XXXXXXXXXXXXXXXXXXXXXXXXXXX..........XXXXXXXXXXX.......................XXXXXXXXXXXX........XXXXXXXXXXXXX........",
  "................XXXXXXXXXX...........XXXXXXXXXX...................XXXXXXXXXXXXXXXXXXXXXXXXXX...........XXXXXXXXXXX.......................XXXXXXXXXXXX.........XXXXXXXXXXXXX.......",
  "................XXXXXXXXXX...........XXXXXXXXXX....................XXXXXXXXXXXXXXXXXXXXXXXX............XXXXXXXXXXXX......................XXXXXXXXXXXX..........XXXXXXXXXXXXX......",
  ".................XXXXXXXX.............XXXXXXXXX.....................XXXXXXXXXXXXXXXXXXXXXX............XXXXXXXXXXXXXXX...................XXXXXXXXXXXXXX........XXXXXXXXXXXXXXXX....",
  ".................XXXXXXXX.............XXXXXXXX.......................XXXXXXXXXXXXXXXXXXXX..........XXXXXXXXXXXXXXXXXXXX..............XXXXXXXXXXXXXXXXXXX....XXXXXXXXXXXXXXXXXXXX..",
  ".................XXXXXXXX..............XXXXXXX.........................XXXXXXXXXXXXXXXXX..........XXXXXXXXXXXXXXXXXXXXXX............XXXXXXXXXXXXXXXXXXXXX..XXXXXXXXXXXXXXXXXXXXXXX",
  "..................XXXXXX...............XXXXXXX..........................XXXXXXXXXXXXXX............XXXXXXXXXXXXXXXXXXXXXX.............XXXXXXXXXXXXXXXXXXX....XXXXXXXXXXXXXXXXXXXXXX",
  "...................XXXXX................XXXXX..............................XXXXXXXX...............................................................................................",
];
// "UI" on the grid of the logo. The number is the shade of the row.
const large = logoRows.map((columns, row) => Array.from({ length: 9 }, (_, column) => (columns.includes(column) ? Math.floor(row / 2) + 1 : ".")).join(""));

// Units of the logo drawing: the large squares are 12 wide and 14.6 apart, the small ones an eighth of that.
const step = 14.6;
const start = 335.1;
const width = start + 9 * step - 2.6;
/** The "k" is three small rows taller than "UI". */
const top = (3 * step) / 4;
const percent = (part: number) => `${((part / width) * 100).toFixed(3)}%`;
// Every pixel of "werk" is a shade of the brand colour, no black (owner, 2026-12-30).
const blue = ["text-primary"];
const lighter = ["text-[color-mix(in_oklab,var(--primary)_70%,white)]", "text-[color-mix(in_oklab,var(--primary)_45%,white)]"];
const squares = { gap: 2.6 / 12, radius: 0.28 };

/** The WerkUI logo for the large line at the end of the footer: "werk" in fine squares, "UI" in the large ones of the logo (owner, 2026-12-29). The squares flicker. */
export function PixelWordmark() {
  return (
    // The footer cuts the last rows, so the word looks as if it goes on below the page (owner, 2026-12-29).
    <div className="flex items-start justify-between pb-[0.75%]">
      <FlickerGrid rows={letters} colors={blue} accents={lighter} accentShare={0.4} {...squares} opacity={[0.3, 1]} style={{ width: percent((178 * step) / 8 - 0.33) }} />
      <FlickerGrid rows={large} colors={logoShades} {...squares} opacity={[0.35, 1]} style={{ width: percent(9 * step - 2.6), marginTop: percent(top) }} />
    </div>
  );
}
