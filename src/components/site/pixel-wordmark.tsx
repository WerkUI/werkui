import { logoRows, logoShades } from "./werkui-logo";

// The letters of the logo on a grid three times and two times finer than the one of "UI".
const fine = [
  ".......................................................X..........",
  "....................................................XXXX..........",
  "..................................................XXXXXX..........",
  "...................................................XXXXX..........",
  "...................................................XXXXX..........",
  "....................................................XXXX..........",
  "....................................................XXXX..........",
  "....................................................XXXX..........",
  "....................................................XXXX..........",
  "XXXXXXX.XXXXXXX....XXXX.....XXXXX.......XXX..XXXX...XXXX...XXXXXXX",
  "..XXXXX...XXXXX....XXX....XXX..XXX...XXXXXX.XXXXX...XXXX....XXXX..",
  "..XXXXX...XXXXX....XX....XXX....XXX...XXXXXXXXXXX...XXXX....XX....",
  "...XXXX....XXXX...XX....XXXX....XXX....XXXXX..XX....XXXX...XX.....",
  "...XXXX...XXXXX...XX....XXXXXXXXXXX....XXXX.........XXXX..X.......",
  "....XXX...XXXXX...XX....XXXXXXXXXX.....XXXX.........XXXX.XX.......",
  "....XXXX..XXXXX..XX.....XXX............XXXX.........XXXXXXXX......",
  "....XXXX.XX.XXXX.XX.....XXX............XXXX.........XXXXXXXXX.....",
  ".....XXX.XX..XXX.XX.....XXXX...........XXXX.........XXXX.XXXX.....",
  ".....XXXXXX..XXXXX......XXXX...........XXXX.........XXXX..XXXX....",
  "......XXXX...XXXXX......XXXXXX...XX....XXXX.........XXXX...XXXX...",
  "......XXXX....XXXX.......XXXXXXXXXX....XXXX.........XXXX...XXXXX..",
  "......XXXX....XXX.........XXXXXXXX....XXXXXX......XXXXXXX..XXXXXXX",
  ".......XX......XX..........XXXXX.....XXXXXXXX.....XXXXXXX..XXXXXXX",
];
const large = [
  "............................................",
  "...................................XX.......",
  "..................................XXX.......",
  "..................................XXX.......",
  "..................................XXX.......",
  "..................................XXX.......",
  "..................................XXX.......",
  ".XXXX.XXXX...XX...XXXXX..XXXXXXXX.XXX...XXX.",
  "..XXX..XXX..XX...XX..XX..XXXXXXX..XXX...X...",
  "..XXX..XXX..X...XXXXXXXX..XXX.....XXX..X....",
  "...XX..XXX..X...XX........XXX.....XXXXXX....",
  "...XX.XXXX.XX...XX........XXX.....XXXXXX....",
  "...XX.X..XXX....XXX.......XXX.....XXX.XXX...",
  "....XXX..XXX....XXX...X...XXX.....XXX..XXX..",
  "....XXX..XXX.....XXXXXX...XXX.....XXX..XXXX.",
  "....XX....X.......XXXX...XXXXX...XXXXX.XXXXX",
];
const step = 14.6;
const start = 335.1;
const width = start + 9 * step - 2.6;
const designs = {
  fine: { map: fine, size: step / 3, squares: false },
  large: { map: large, size: step / 2, squares: false },
  mixed: { map: fine, size: step / 3, squares: true },
};

/** A four-point star in a square of the given size. A higher bend makes it fuller. */
function star(x: number, y: number, size: number, bend: number) {
  const half = size / 2;
  const [cx, cy, d] = [x + half, y + half, half * bend];
  const n = (value: number) => value.toFixed(2);
  return `M${n(cx)} ${n(y)}Q${n(cx + d)} ${n(cy - d)} ${n(x + size)} ${n(cy)}Q${n(cx + d)} ${n(cy + d)} ${n(cx)} ${n(y + size)}Q${n(cx - d)} ${n(cy + d)} ${n(x)} ${n(cy)}Q${n(cx - d)} ${n(cy - d)} ${n(cx)} ${n(y)}z`;
}

/** The WerkUI logo drawn in small stars, for the large line at the end of the footer. */
export function PixelWordmark({ design = "fine" }: { design?: keyof typeof designs }) {
  const { map, size, squares } = designs[design];
  const top = (7 - map.length * (size / step)) * step;
  const id = `wordmark-${design}`;
  // One path of whole runs, cut into stars by the pattern.
  const runs = map.flatMap((row, y) =>
    [...row.matchAll(/X+/g)].map((run) => {
      const length = (run[0].length * size).toFixed(2);
      return `M${(run.index * size).toFixed(2)} ${(top + y * size).toFixed(2)}h${length}v${size.toFixed(2)}h-${length}z`;
    }),
  );
  // The room under the letters keeps the last row clear of the edge, where the footer fades and cuts.
  return (
    <svg viewBox={`0 ${top - 1} ${width} ${7 * step - top + width * 0.07}`} aria-hidden className="h-auto w-full overflow-visible">
      <defs>
        <pattern id={id} y={top} width={size} height={size} patternUnits="userSpaceOnUse">
          <path d={star(0, 0, size, 0.27)} fill="currentColor" />
        </pattern>
      </defs>
      <path d={runs.join("")} fill={`url(#${id})`} />
      {logoRows.map((columns, row) => (
        <g key={row} className={logoShades[Math.floor(row / 2)]}>
          {squares ? (
            columns.map((column) => <rect key={column} x={(start + column * step).toFixed(1)} y={(row * step).toFixed(1)} width="12" height="12" rx="3.4" />)
          ) : (
            <path d={columns.map((column) => star(start + column * step - 1.3, row * step - 1.3, step, 0.18)).join("")} />
          )}
        </g>
      ))}
    </svg>
  );
}
