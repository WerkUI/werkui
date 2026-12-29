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
const step = 14.6;
const size = step / 4;
/** The "k" is three small rows taller than "UI". */
const top = -3 * size;
const start = 335.1;
const width = start + 9 * step - 2.6;

// Whole runs, cut into squares by the pattern.
const runs = letters
  .flatMap((row, y) =>
    [...row.matchAll(/X+/g)].map((run) => {
      const length = (run[0].length * size).toFixed(2);
      return `M${(run.index * size).toFixed(2)} ${(top + y * size).toFixed(2)}h${length}v${size.toFixed(2)}h-${length}z`;
    }),
  )
  .join("");

/** The WerkUI logo for the large line at the end of the footer: "werk" in small squares, "UI" in the large ones of the logo (owner, 2026-12-29). */
export function PixelWordmark() {
  // The room under the letters keeps the last row clear of the edge, where the footer fades and cuts.
  return (
    <svg viewBox={`0 ${top - 1} ${width} ${7 * step - top + width * 0.07}`} aria-hidden className="h-auto w-full">
      <defs>
        <pattern id="wordmark-square" y={top} width={size} height={size} patternUnits="userSpaceOnUse">
          <rect width="3" height="3" rx="0.84" fill="currentColor" />
        </pattern>
      </defs>
      <path d={runs} fill="url(#wordmark-square)" />
      {logoRows.map((columns, row) => (
        <g key={row} className={logoShades[Math.floor(row / 2)]}>
          {columns.map((column) => (
            <rect key={column} x={(start + column * step).toFixed(1)} y={(row * step).toFixed(1)} width="12" height="12" rx="3.4" />
          ))}
        </g>
      ))}
    </svg>
  );
}
