import { FlickerGrid } from "@/registry/werkui/flicker-grid";
import { logoRows, logoShades } from "./werkui-logo";

// The letters of the logo on a grid four times finer than the one of "UI".
const letters = [
  ".........................................................................................",
  "........................................................................XXX..............",
  ".....................................................................XXXXX...............",
  "...................................................................XXXXXXX...............",
  "....................................................................XXXXXX...............",
  ".....................................................................XXXXX...............",
  ".....................................................................XXXXX...............",
  ".....................................................................XXXXX...............",
  ".....................................................................XXXXX...............",
  ".....................................................................XXXXX...............",
  ".....................................................................XXXXX...............",
  ".....................................................................XXXXX...............",
  "XXXXXXXXX..XXXXXXXXX.....XXXXXX.......XXXXX............XX....XXX.....XXXXX...........XXX.",
  "XXXXXXXXX..XXXXXXXXX.....XXXXXX.....XXXXXXXXX.......XXXXX..XXXXXX....XXXXX....XXXXXXXXX..",
  "..XXXXXXX....XXXXXX......XXXX......XXX....XXXX....XXXXXXX.XXXXXXX....XXXXX......XXXXX....",
  "...XXXXXX.....XXXXXX.....XXX......XXX......XXXX...XXXXXXXXXXXXXXX....XXXXX......XXX......",
  "....XXXXX.....XXXXXX.....XX......XXXX......XXXX....XXXXXXXX.XXXX.....XXXXX.....XX........",
  "....XXXXX.....XXXXXX....XXX.....XXXXX.....XXXXX....XXXXXXX...........XXXXX....XX.........",
  "....XXXXXX....XXXXXX....XXX.....XXXXXXXXXXXXXXX....XXXXXX............XXXXX...XX..........",
  ".....XXXXX...XXXXXXX....XX......XXXXXXXXXXXXXX.....XXXXXX............XXXXX..XXX..........",
  ".....XXXXX...XXXXXXXX...XX.....XXXXX...............XXXXXX............XXXXXXXXXX..........",
  "......XXXX...XX.XXXXX..XXX.....XXXXX...............XXXXXX............XXXXXXXXXXX.........",
  "......XXXX..XXX..XXXX..XX......XXXXX...............XXXXXX............XXXXX.XXXXXX........",
  "......XXXXX.XXX..XXXX..XX.......XXXXX..............XXXXXX............XXXXX..XXXXXX.......",
  ".......XXXX.XX...XXXX.XXX.......XXXXX..............XXXXXX............XXXXX...XXXXX.......",
  ".......XXXXXXX....XXXXXX........XXXXXX.......XX....XXXXXX............XXXXX...XXXXXX......",
  ".......XXXXXXX....XXXXXX........XXXXXXXX....XXX....XXXXXX............XXXXX....XXXXXX.....",
  "........XXXXX.....XXXXXX.........XXXXXXXXXXXXX.....XXXXXX............XXXXX.....XXXXXX....",
  "........XXXXX......XXXX...........XXXXXXXXXXX......XXXXXXX..........XXXXXXX....XXXXXXXX..",
  ".........XXXX......XXXX............XXXXXXXXX.....XXXXXXXXXXX......XXXXXXXXXX..XXXXXXXXXXX",
  ".........XXX........XXX..............XXXXXX......XXX.....XXX.......XX.....XX.......XXXXX.",
];
// "UI" on the grid of the logo. The number is the shade of the row.
const large = logoRows.map((columns, row) => Array.from({ length: 9 }, (_, column) => (columns.includes(column) ? Math.floor(row / 2) + 1 : ".")).join(""));

// Units of the logo drawing: the large squares are 12 wide and 14.6 apart, the small ones a quarter of that.
const step = 14.6;
const start = 335.1;
const width = start + 9 * step - 2.6;
/** The "k" is three small rows taller than "UI". */
const top = (3 * step) / 4;
const percent = (part: number) => `${((part / width) * 100).toFixed(3)}%`;
// Blue pixels that come and go in "werk", like the ones of "UI" (owner, 2026-12-30).
const blues = ["text-primary", logoShades[1]];
const squares = { gap: 2.6 / 12, radius: 0.28 };

/** The WerkUI logo for the large line at the end of the footer: "werk" in small squares, "UI" in the large ones of the logo (owner, 2026-12-29). The squares flicker. */
export function PixelWordmark() {
  return (
    // The footer cuts the last rows, so the word looks as if it goes on below the page (owner, 2026-12-29).
    <div className="flex items-start justify-between pb-[0.75%]">
      <FlickerGrid rows={letters} accents={blues} accentShare={0.3} {...squares} opacity={[0.2, 1]} style={{ width: percent((89 * step) / 4 - 0.65) }} />
      <FlickerGrid rows={large} colors={logoShades} {...squares} opacity={[0.35, 1]} style={{ width: percent(9 * step - 2.6), marginTop: percent(top) }} />
    </div>
  );
}
