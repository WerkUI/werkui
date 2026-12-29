import { logoShades } from "./werkui-logo";

// The letters of the logo in small squares, four to one square of its "UI".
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
// "UI" in the same small squares, so the corners can be round.
const ui = [
  "XXXXXXXX........XXXXXXXX....XXXXXXXX",
  "XXXXXXXX........XXXXXXXX....XXXXXXXX",
  "XXXXXXXX........XXXXXXXX....XXXXXXXX",
  "XXXXXXXX........XXXXXXXX....XXXXXXXX",
  "XXXXXXXX........XXXXXXXX....XXXXXXXX",
  "XXXXXXXX........XXXXXXXX....XXXXXXXX",
  "XXXXXXXX........XXXXXXXX....XXXXXXXX",
  "XXXXXXXX........XXXXXXXX....XXXXXXXX",
  "XXXXXXXX........XXXXXXXX....XXXXXXXX",
  "XXXXXXXX........XXXXXXXX....XXXXXXXX",
  "XXXXXXXX........XXXXXXXX....XXXXXXXX",
  "XXXXXXXX........XXXXXXXX....XXXXXXXX",
  "XXXXXXXX........XXXXXXXX....XXXXXXXX",
  "XXXXXXXX........XXXXXXXX....XXXXXXXX",
  "XXXXXXXX........XXXXXXXX....XXXXXXXX",
  "XXXXXXXX........XXXXXXXX....XXXXXXXX",
  "XXXXXXXX........XXXXXXXX....XXXXXXXX",
  "XXXXXXXXX......XXXXXXXXX....XXXXXXXX",
  "XXXXXXXXX......XXXXXXXXX....XXXXXXXX",
  "XXXXXXXXXX....XXXXXXXXXX....XXXXXXXX",
  "XXXXXXXXXXXXXXXXXXXXXXXX....XXXXXXXX",
  "XXXXXXXXXXXXXXXXXXXXXXXX....XXXXXXXX",
  "XXXXXXXXXXXXXXXXXXXXXXXX....XXXXXXXX",
  ".XXXXXXXXXXXXXXXXXXXXXX.....XXXXXXXX",
  ".XXXXXXXXXXXXXXXXXXXXXX.....XXXXXXXX",
  "..XXXXXXXXXXXXXXXXXXXX......XXXXXXXX",
  "...XXXXXXXXXXXXXXXXXX.......XXXXXXXX",
  ".....XXXXXXXXXXXXXX.........XXXXXXXX",
];
const size = 3.65;
/** Column of the "U". */
const start = 92;
/** The "k" is three rows taller than "UI". */
const top = -3 * size;
const width = (start + ui[0].length) * size - 0.65;

/** A path of whole runs. The mask cuts them into squares. */
const draw = (rows: string[], left: number, first: number) =>
  rows
    .flatMap((row, y) =>
      [...row.matchAll(/X+/g)].map((run) => {
        const length = (run[0].length * size).toFixed(2);
        return `M${((left + run.index) * size).toFixed(2)} ${((first + y) * size).toFixed(2)}h${length}v${size}h-${length}z`;
      }),
    )
    .join("");

/** Rows of "UI" that share one shade. */
const band = ui.length / 4;

/** The WerkUI logo drawn in small squares only (owner, 2026-12-29), for the large line at the end of the footer. */
export function PixelWordmark() {
  const height = ui.length * size - top;
  // The room under the letters keeps the last row clear of the edge, where the footer fades and cuts.
  return (
    <svg viewBox={`0 ${top - 1} ${width} ${height + width * 0.07}`} aria-hidden className="h-auto w-full">
      <defs>
        <pattern id="wordmark-square" y={top} width={size} height={size} patternUnits="userSpaceOnUse">
          <rect width="3" height="3" rx="0.84" fill="white" />
        </pattern>
        <mask id="wordmark-squares" maskUnits="userSpaceOnUse" x="0" y={top} width={width} height={height}>
          <rect y={top} width={width} height={height} fill="url(#wordmark-square)" />
        </mask>
      </defs>
      <g mask="url(#wordmark-squares)">
        <path d={draw(letters, 0, -3)} fill="currentColor" />
        {logoShades.map((shade, i) => (
          <path key={shade} d={draw(ui.slice(i * band, (i + 1) * band), start, i * band)} className={shade} />
        ))}
      </g>
    </svg>
  );
}
