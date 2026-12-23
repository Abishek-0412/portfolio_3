import { flow } from "../data";

/** Plate geometry in SVG units: half width, half depth, thickness, distance between layers. */
const CX = 260;
const A = 230;
const B = 80;
const T = 22;
const GAP = 135;
const TOP = 85;
const HEIGHT = 600;

type Tile = [x: number, y: number, w: number, h: number, strong?: boolean];

/** What sits on each layer, drawn flat in a -1..1 square and projected onto the plate. */
const layers: { top: string; left: string; right: string; tiles: Tile[] }[] = [
  {
    // client: an app window with a sidebar and cards
    top: "#ffb31f", left: "#d98f05", right: "#b87600",
    tiles: [[-0.8, -0.8, 1.6, 0.2, true], [-0.8, -0.5, 0.4, 1.3], [-0.3, -0.5, 0.5, 0.6], [0.3, -0.5, 0.5, 0.6], [-0.3, 0.2, 1.1, 0.6]],
  },
  {
    // API: one gateway linked to its services
    top: "#e3155f", left: "#b40d49", right: "#8f0838",
    tiles: [
      [-0.6, -0.04, 1.2, 0.08], [-0.04, -0.6, 0.08, 1.2], [-0.25, -0.25, 0.5, 0.5, true],
      [-0.85, -0.17, 0.34, 0.34], [0.51, -0.17, 0.34, 0.34], [-0.17, -0.85, 0.34, 0.34], [-0.17, 0.51, 0.34, 0.34],
    ],
  },
  {
    // async: three queues with jobs waiting
    top: "#4a35e0", left: "#2a1bb0", right: "#1d1080",
    tiles: [-0.72, -0.17, 0.38].flatMap((y, row) =>
      Array.from({ length: 5 - row }, (_, i): Tile => [-0.8 + i * 0.33, y, 0.25, 0.34, i === 4 - row]),
    ),
  },
  {
    // data: a table with a header row
    top: "#00917f", left: "#00786b", right: "#005c52",
    tiles: [-0.8, -0.38, 0.04, 0.46].flatMap((y, row) =>
      [-0.8, -0.24, 0.32].map((x): Tile => [x, y, 0.48, 0.32, row === 0]),
    ),
  },
];

const points = (...p: [number, number][]) => p.map(([x, y]) => `${x},${y}`).join(" ");

/** The four layers of a system, as an exploded stack. Labels line up with their plates at any size. */
export function LayerStack() {
  return (
    <div className="stack">
      <svg viewBox={`0 0 520 ${HEIGHT}`} aria-hidden="true">
        {/* Painted from the bottom layer up, so upper plates overlap lower ones. */}
        {layers.map((_, k) => layers.length - 1 - k).map((k) => {
          const { top, left, right, tiles } = layers[k];
          const cy = TOP + k * GAP;
          return (
            <g key={k} className="layer">
              {k < layers.length - 1 && (
                <g className="layer-link">
                  <path d={`M${CX} ${cy + B + T}V${cy + GAP - 4}`} />
                  <ellipse cx={CX} cy={cy + GAP} rx="9" ry="4" />
                </g>
              )}
              <polygon fill={left} points={points([CX - A, cy], [CX, cy + B], [CX, cy + B + T], [CX - A, cy + T])} />
              <polygon fill={right} points={points([CX + A, cy], [CX, cy + B], [CX, cy + B + T], [CX + A, cy + T])} />
              <polygon fill={top} points={points([CX, cy - B], [CX + A, cy], [CX, cy + B], [CX - A, cy])} />
              <g transform={`matrix(${A / 2} ${B / 2} ${-A / 2} ${B / 2} ${CX} ${cy})`} fill="#fff">
                {tiles.map(([x, y, w, h, strong], i) => (
                  <rect key={i} x={x} y={y} width={w} height={h} rx="0.04" opacity={strong ? 0.95 : 0.42} />
                ))}
              </g>
            </g>
          );
        })}
      </svg>
      <ol>
        {flow.map((f, k) => (
          <li key={f.name} style={{ top: `${((TOP + k * GAP + T / 2) / HEIGHT) * 100}%` }}>
            <strong>{f.name}</strong>
            {f.tech.replaceAll(" · ", ", ")}
          </li>
        ))}
      </ol>
    </div>
  );
}
