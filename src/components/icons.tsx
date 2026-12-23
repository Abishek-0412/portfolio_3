const base = { width: 20, height: 20, viewBox: "0 0 20 20", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

export const ArrowOut = () => (
  <svg {...base}><path d="M6 14 14 6M7.5 6H14v6.5" /></svg>
);
export const Download = () => (
  <svg {...base}><path d="M10 3.500v9M6.2 9l3.8 3.800L13.8 9M4 16.500h12" /></svg>
);
export const Mail = () => (
  <svg {...base}><rect x="2.5" y="4.5" width="15" height="11" rx="2" /><path d="m3 6 7 5 7-5" /></svg>
);
