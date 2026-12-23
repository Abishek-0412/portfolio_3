import { useRef } from "react";
import { flow, reasons } from "../data";
import { gsap, MOTION_OK, useGSAP } from "../lib/motion";

const COLORS = ["#2a1bb0", "#e3155f", "#ffb31f", "#00786b"];
const STRANDS = 16;
const GATES = [150, 450, 750, 1050];

/** Loose strands gather at each layer of the system, cross, and spread again. */
const strands = Array.from({ length: STRANDS }, (_, i) => {
  const lane = (k: number) => 24 + ((i * [1, 7, 11, 5, 9][k] + k * 3) % STRANDS) * 15.5;
  const gate = 105 + i * 4.8;
  let d = `M0 ${lane(0)}`;
  let x = 0;
  GATES.forEach((g, k) => {
    d += ` C${x + 70} ${lane(k)} ${g - 90} ${gate} ${g - 14} ${gate} L${g + 14} ${gate}`;
    x = g + 14;
    const next = k === GATES.length - 1 ? 1200 : (g + GATES[k + 1]) / 2;
    d += ` C${g + 80} ${gate} ${next - 60} ${lane(k + 1)} ${next} ${lane(k + 1)}`;
    x = next;
  });
  return { d, color: COLORS[i % COLORS.length] };
});

export function HowIBuild() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from(".flow svg", {
          clipPath: "inset(0 100% 0 0)",
          ease: "none",
          scrollTrigger: { trigger: ".flow", start: "top 82%", end: "bottom 55%", scrub: 0.6 },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section className="build" id="build" ref={ref}>
      <div className="wrap"><h2>Many threads, one system that holds under load</h2></div>
      <div className="flow">
        <svg viewBox="0 0 1200 285" preserveAspectRatio="none" aria-hidden="true">
          {strands.map((s, i) => (
            <path key={i} className="strand" d={s.d} stroke={s.color} vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        <ol>
          {flow.map((f) => (
            <li key={f.name}><strong>{f.name}</strong>{f.tech.replaceAll(" · ", ", ")}</li>
          ))}
        </ol>
      </div>
      <div className="reasons wrap">
        {reasons.map((r) => (
          <div key={r.title}>
            <h3>{r.title}</h3>
            <p>{r.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
