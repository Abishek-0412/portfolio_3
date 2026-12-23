/** Point `t` (0..1) along thread `i`: x, y (down), z, and 0..1 blend towards the accent colour. */
export type Figure = (i: number, t: number) => [number, number, number, number];

export const THREADS = 96;
const TAU = Math.PI * 2;

/** Wine glass: rings of a turned profile, with the wine in the accent colour. */
const glass: Figure = (i, t) => {
  let r: number, y: number;
  let accent = 0;
  if (i < 60) {
    const u = i / 59;
    r = 0.62 * Math.pow(Math.sin(Math.PI * (0.3 + 0.69 * u)), 0.65);
    y = -1.05 + u * 1.15;
    accent = u > 0.4 ? 1 : 0;
  } else if (i < 72) {
    // the stem runs lengthways
    const a = ((i - 60) / 12) * TAU;
    return [0.035 * Math.cos(a), 0.1 + t * 0.78, 0.035 * Math.sin(a), 0];
  } else {
    const u = (i - 72) / 23;
    r = 0.035 + 0.44 * u;
    y = 0.88 + 0.14 * Math.sqrt(u);
  }
  return [r * Math.cos(t * TAU), y, r * Math.sin(t * TAU), accent];
};

const FOX = [[-0.92, -1], [-0.34, -0.5], [0.34, -0.5], [0.92, -1], [0.84, 0.08], [0, 0.98], [-0.84, 0.08], [-0.92, -1]];
const foxLengths = FOX.slice(1).map((p, k) => Math.hypot(p[0] - FOX[k][0], p[1] - FOX[k][1]));
const foxTotal = foxLengths.reduce((a, b) => a + b);

/** Fox head: nested outlines rising towards the nose. */
const fox: Figure = (i, t) => {
  if (i >= 80) {
    const side = i % 2 ? 1 : -1;
    const s = (1 + Math.floor((i - 80) / 2)) / 8;
    const a = t * TAU;
    const x = Math.cos(a) * 0.15 * s;
    return [side * (0.36 + x), 0.02 - x * 0.45 + Math.sin(a) * 0.055 * s, 0.12, 1];
  }
  let d = t * foxTotal;
  let k = 0;
  while (k < foxLengths.length - 1 && d > foxLengths[k]) d -= foxLengths[k++];
  const f = Math.min(1, d / foxLengths[k]);
  const depth = i / 79;
  const s = 1 - depth * 0.95;
  const x = FOX[k][0] + (FOX[k + 1][0] - FOX[k][0]) * f;
  const y = FOX[k][1] + (FOX[k + 1][1] - FOX[k][1]) * f;
  return [x * s, y * s + depth * 0.62, depth * 0.36 - 0.1, 0];
};

/** Two linked rings. */
const rings: Figure = (i, t) => {
  const second = i >= THREADS / 2;
  const minor = ((i % (THREADS / 2)) / (THREADS / 2)) * TAU;
  const R = 0.62 + 0.11 * Math.cos(minor);
  const x = R * Math.cos(t * TAU);
  const y = R * Math.sin(t * TAU);
  const z = 0.11 * Math.sin(minor);
  const tilt = second ? 1.05 : -0.35;
  return [x + (second ? 0.44 : -0.44), y * Math.cos(tilt) - z * Math.sin(tilt), y * Math.sin(tilt) + z * Math.cos(tilt), second ? 1 : 0];
};

/** Agent graph: one input splits into three agents and joins again. */
const graph: Figure = (i, t) => {
  const branch = (i % 3) - 1;
  const v = Math.floor(i / 3) / (THREADS / 3);
  const around = v * TAU + t * 3.5;
  const swell = 0.2 * Math.pow(Math.abs(Math.sin(t * TAU)), 0.8) + 0.012;
  const x = branch * 0.82 * Math.pow(Math.sin(Math.PI * t), 1.3);
  return [x + swell * Math.cos(around), -1.05 + 2.1 * t, swell * Math.sin(around), branch === 0 ? 1 : 0];
};

/** Eye: nested lids around a guilloche iris. */
const eye: Figure = (i, t) => {
  const a = t * TAU;
  if (i < 30) {
    const s = 1 - (i / 29) * 0.24;
    const sin = Math.sin(a);
    return [1.2 * s * Math.cos(a), 0.68 * s * sin * Math.pow(Math.abs(sin), 0.35), -0.25 * Math.cos(a) ** 2, 0];
  }
  if (i < 40) {
    const r = 0.17 * ((i - 29) / 11);
    return [r * Math.cos(a), r * Math.sin(a), 0.2, 0];
  }
  // fewer distinct curves than threads keeps the iris open
  const r = 0.35 + 0.13 * Math.sin(a * 7 + (((i - 40) % 14) / 14) * TAU);
  return [r * Math.cos(a), r * Math.sin(a), 0.2 - r * 0.35, 1];
};

export type WorkLook = { ground: string; line: string; accent: string; figure: Figure; tilt: number };

/** Section colour and line figure for each professional project. */
export const workLooks: Record<string, WorkLook> = {
  Corksy: { ground: "#4c0b2a", line: "#f7d9c4", accent: "#ff5a6e", figure: glass, tilt: 0.3 },
  "Incentive Fox": { ground: "#a33a05", line: "#ffd45e", accent: "#ffffff", figure: fox, tilt: 0 },
  SpotMI: { ground: "#8f0c4b", line: "#ffc3d8", accent: "#ffb31f", figure: rings, tilt: 0 },
  aRa: { ground: "#2c178a", line: "#b9abff", accent: "#ffb31f", figure: graph, tilt: 0.12 },
  "Retina Watch": { ground: "#004a43", line: "#a5ecd6", accent: "#ffb31f", figure: eye, tilt: 0 },
};
