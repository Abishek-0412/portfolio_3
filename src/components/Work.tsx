import { useRef, useState } from "react";
import { projects } from "../data";
import { workLooks } from "../lib/figures";
import { ScrollTrigger, useGSAP } from "../lib/motion";
import { ProjectFigure } from "./ProjectFigure";
import { useCompact } from "./useCompact";

export function Work() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const compact = useCompact();
  const look = workLooks[projects[active].name];

  useGSAP(
    () => {
      ref.current!.querySelectorAll("article").forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: compact ? "top 88%" : "top 60%",
          end: compact ? "bottom 88%" : "bottom 60%",
          onToggle: (self) => self.isActive && setActive(i),
        });
      });
    },
    { scope: ref, dependencies: [compact], revertOnUpdate: true },
  );

  return (
    <section className="work" id="work" ref={ref} style={{ backgroundColor: look.ground }}>
      <div className="work-figure">
        <ProjectFigure look={look} />
      </div>
      <div className="work-list">
        <h2>Platforms I built at Brightspot</h2>
        {projects.map((p, i) => (
          <article key={p.name} data-active={i === active}>
            <h3>{p.name}</h3>
            <p className="work-tagline">{p.tagline}</p>
            <ul>{p.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
            <p className="work-stack">{p.tags.join(", ")}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
