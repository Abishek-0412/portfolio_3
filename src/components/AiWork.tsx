import { useRef } from "react";
import { agentRun, ai } from "../data";
import { gsap, MOTION_OK, useGSAP } from "../lib/motion";

export function AiWork() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from(".run li", {
          clipPath: "inset(0 100% 0 0)",
          duration: 0.55,
          ease: "power2.out",
          stagger: 0.22,
          scrollTrigger: { trigger: ".run", start: "top 88%", once: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section className="ai" id="ai" ref={ref}>
      <div className="wrap ai-grid">
        <div>
          <h2>AI agents, built and used daily</h2>
          <dl className="ai-points">
            {ai.points.map((p) => (
              <div key={p.title}><dt>{p.title}</dt><dd>{p.body}</dd></div>
            ))}
          </dl>
        </div>
        <figure className="run">
          <ol>
            {agentRun.map((l) => (
              <li key={l.text} data-t={l.t}>
                <span>{l.text}</span>
                {"status" in l && <em>{l.status}</em>}
              </li>
            ))}
          </ol>
          <figcaption>Illustrative run of the aRa agent graph. Daily tools: {ai.tools.join(", ")}.</figcaption>
        </figure>
      </div>
    </section>
  );
}
