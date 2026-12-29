import { logoRows, logoShades } from "./werkui-logo";

// The letters of the logo on a grid four times finer than the one of "UI".
const serif = [
  "..........................................................................................",
  "........................................................................XXX...............",
  ".....................................................................XXXXX................",
  "...................................................................XXXXXXX................",
  "....................................................................XXXXXX................",
  ".....................................................................XXXXX................",
  ".....................................................................XXXXX................",
  ".....................................................................XXXXX................",
  ".....................................................................XXXXX................",
  ".....................................................................XXXXX................",
  ".....................................................................XXXXX................",
  ".....................................................................XXXXX................",
  "XXXXXXXXX..XXXXXXXXX.....XXXXXX.......XXXXX............XX....XXX.....XXXXX...........XXX..",
  "XXXXXXXXX..XXXXXXXXX.....XXXXXX.....XXXXXXXXX.......XXXXX..XXXXXX....XXXXX....XXXXXXXXX...",
  "..XXXXXXX....XXXXXX......XXXX......XXX....XXXX....XXXXXXX.XXXXXXX....XXXXX......XXXXX.....",
  "...XXXXXX.....XXXXXX.....XXX......XXX......XXXX...XXXXXXXXXXXXXXX....XXXXX......XXX.......",
  "....XXXXX.....XXXXXX.....XX......XXXX......XXXX....XXXXXXXX.XXXX.....XXXXX.....XX.........",
  "....XXXXX.....XXXXXX....XXX.....XXXXX.....XXXXX....XXXXXXX...........XXXXX....XX..........",
  "....XXXXXX....XXXXXX....XXX.....XXXXXXXXXXXXXXX....XXXXXX............XXXXX...XX...........",
  ".....XXXXX...XXXXXXX....XX......XXXXXXXXXXXXXX.....XXXXXX............XXXXX..XXX...........",
  ".....XXXXX...XXXXXXXX...XX.....XXXXX...............XXXXXX............XXXXXXXXXX...........",
  "......XXXX...XX.XXXXX..XXX.....XXXXX...............XXXXXX............XXXXXXXXXXX..........",
  "......XXXX..XXX..XXXX..XX......XXXXX...............XXXXXX............XXXXX.XXXXXX.........",
  "......XXXXX.XXX..XXXX..XX.......XXXXX..............XXXXXX............XXXXX..XXXXXX........",
  ".......XXXX.XX...XXXX.XXX.......XXXXX..............XXXXXX............XXXXX...XXXXX........",
  ".......XXXXXXX....XXXXXX........XXXXXX.......XX....XXXXXX............XXXXX...XXXXXX.......",
  ".......XXXXXXX....XXXXXX........XXXXXXXX....XXX....XXXXXX............XXXXX....XXXXXX......",
  "........XXXXX.....XXXXXX.........XXXXXXXXXXXXX.....XXXXXX............XXXXX.....XXXXXX.....",
  "........XXXXX......XXXX...........XXXXXXXXXXX......XXXXXXX..........XXXXXXX....XXXXXXXX...",
  ".........XXXX......XXXX............XXXXXXXXX.....XXXXXXXXXXX......XXXXXXXXXX..XXXXXXXXXXX.",
  ".........XXX........XXX..............XXXXXX......XXX.....XXX.......XX.....XX.......XXXXX..",
];
const lower = [
  "......................XX....",
  "......................XX....",
  "XX.XX.XX..XXXX..XX.XX.XX..XX",
  "XX.XX.XX.XX..XX.XXXX..XX.XX.",
  "XX.XX.XX.XXXXXX.XX....XXXX..",
  "XXXXXXXX.XX.....XX....XX.XX.",
  ".XX..XX...XXXX..XX....XX..XX",
];
const upper = [
  "XX.XX.XX.XXXXXX.XXXXX..XX..XX",
  "XX.XX.XX.XX.....XX..XX.XX..XX",
  "XX.XX.XX.XX.....XX..XX.XX.XX.",
  "XX.XX.XX.XXXXX..XXXXX..XXXX..",
  "XX.XX.XX.XX.....XX.XX..XX.XX.",
  "XXXXXXXX.XX.....XX..XX.XX..XX",
  ".XX..XX..XXXXXX.XX..XX.XX..XX",
];
const step = 14.6;
const designs = {
  serif: { map: serif, step: step / 4, top: -3 * (step / 4), start: 335.1 },
  lower: { map: lower, step, top: 0, start: 29 * step },
  upper: { map: upper, step, top: 0, start: 30 * step },
};

/** The WerkUI logo drawn in squares only, for the large line at the end of the footer. */
export function PixelWordmark({ design = "serif" }: { design?: keyof typeof designs }) {
  const { map, step: size, top, start } = designs[design];
  const square = size * (12 / step);
  const id = `pixel-${design}`;
  // One path of whole runs, cut into squares by the pattern.
  const runs = map.flatMap((row, y) =>
    [...row.matchAll(/X+/g)].map((run) => `M${(run.index * size).toFixed(2)} ${(top + y * size).toFixed(2)}h${(run[0].length * size).toFixed(2)}v${size.toFixed(2)}h-${(run[0].length * size).toFixed(2)}z`),
  );
  const width = start + 9 * step - 2.6;
  // The room under the letters keeps the last row clear of the edge, where the footer fades and cuts.
  return (
    <svg viewBox={`0 ${top - 1} ${width} ${7 * step - top + width * 0.07}`} aria-hidden className="h-auto w-full">
      <defs>
        <pattern id={id} y={top} width={size} height={size} patternUnits="userSpaceOnUse">
          <rect width={square} height={square} rx={square * 0.28} fill="currentColor" />
        </pattern>
      </defs>
      <path d={runs.join("")} fill={`url(#${id})`} />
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
