import { useRef } from "react";
import { profile, stats } from "../data";
import { gsap, MOTION_OK, SplitText, useGSAP } from "../lib/motion";
import { Portrait } from "./Portrait";

export function About() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const split = SplitText.create(".about-lead", { type: "words" });
        gsap.from(split.words, {
          color: "#8d86ad",
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: ".about-lead", start: "top 78%", end: "bottom 50%", scrub: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section className="about wrap" id="about" ref={ref}>
      <Portrait />
      <div className="about-text">
        <h2 className="sr">About</h2>
        <p className="about-lead">{profile.summary}</p>
        <dl className="facts">
          {stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}{s.suffix}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
