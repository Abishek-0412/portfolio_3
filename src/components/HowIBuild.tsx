import { useRef } from "react";
import { reasons } from "../data";
import { gsap, MOTION_OK, useGSAP } from "../lib/motion";
import { LayerStack } from "./LayerStack";

export function HowIBuild() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        // Layers are in the DOM bottom first. They start pressed together and lift apart.
        gsap
          .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ".stack", start: "top 92%", end: "center 66%", scrub: 0.6 } })
          .from(".layer", { y: (i) => (i - 1.5) * 105, duration: 1 })
          .from(".layer-link", { opacity: 0, duration: 0.25 }, 0.75)
          .from(".stack li", { opacity: 0, x: -18, stagger: 0.08, duration: 0.3 }, 0.55);
      });
    },
    { scope: ref },
  );

  return (
    <section className="build wrap" id="build" ref={ref}>
      <div>
        <h2>Four layers, one system that holds under load</h2>
        <div className="reasons">
          {reasons.map((r) => (
            <div key={r.title}>
              <h3>{r.title}</h3>
              <p>{r.body}</p>
            </div>
          ))}
        </div>
      </div>
      <LayerStack />
    </section>
  );
}
