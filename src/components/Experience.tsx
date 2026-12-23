import { useRef } from "react";
import { experience, milestones } from "../data";
import { gsap, MOTION_OK, useGSAP } from "../lib/motion";

export function Experience() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from(".exp-thread", {
          scaleY: 0,
          transformOrigin: "top",
          stagger: 0.08,
          ease: "none",
          scrollTrigger: { trigger: ".exp-cols", start: "top 80%", end: "bottom 75%", scrub: 0.5 },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section className="exp wrap" id="experience" ref={ref}>
      <header className="exp-head">
        <h2>{experience.company}</h2>
        <p>{experience.role}<br />{experience.location}, {experience.period.replace("—", "to")}</p>
      </header>
      <div className="exp-cols">
        {experience.tabs.map((t) => (
          <div className="exp-col" key={t.label}>
            <span className="exp-thread" aria-hidden="true" />
            <h3>{t.label}</h3>
            <ul>{t.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        ))}
      </div>
      {milestones.map((m) => (
        <p className="exp-edu" key={m.title}><strong>{m.title}</strong> {m.meta}, {m.period}</p>
      ))}
    </section>
  );
}
