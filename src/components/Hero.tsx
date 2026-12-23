import { useRef } from "react";
import { experience, ownProjects, profile, projects } from "../data";
import { gsap, MOTION_OK, SplitText, useGSAP } from "../lib/motion";
import type { SilkColors } from "../lib/silk";
import { Download, Mail } from "./icons";
import { SilkThreads } from "./SilkThreads";

const colors: SilkColors = [["#ffb31f", "#ff7a2f"], ["#e3155f", "#a3129b"], ["#2a1bb0", "#5b46ff"]];

const facts = [
  { label: "Now", value: `Developer Lead at ${experience.company}, since March 2022` },
  { label: "Platforms built", value: projects.map((p) => p.name).join(", "), href: "#work" },
  { label: "Own projects", value: ownProjects.map((p) => p.name).join(", "), href: "#own" },
  { label: "Core stack", value: "React, TypeScript, Node.js, Go, GraphQL, PostgreSQL, AWS, LangGraph", href: "#skills" },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const split = SplitText.create(".hero-name", { type: "chars", mask: "chars", charsClass: "hero-char" });
        gsap
          .timeline({ defaults: { ease: "expo.out", duration: 1.3 }, delay: 0.25 })
          .from(split.chars, { yPercent: 110, stagger: 0.05 })
          .from(".hero-role, .hero-side > *, .hero-facts > div", { y: 24, opacity: 0, stagger: 0.07 }, "<0.45");
      });
    },
    { scope: ref },
  );

  return (
    <section className="hero" ref={ref} data-silk>
      <SilkThreads colors={colors} mid={0.42} />
      <div className="hero-copy">
        <h1>
          <span className="hero-name">Abishek N</span>
          <span className="hero-role">Full Stack Developer &amp; Developer Lead</span>
        </h1>
        <div className="hero-side">
          <p>
            I build real-time commerce platforms, LLM agent workflows, observable cloud systems and cross-platform
            apps. Based in {profile.location}.
          </p>
          <div className="actions">
            <a className="btn btn-solid" href={`mailto:${profile.email}`}><Mail />Email me</a>
            <a className="btn" href={profile.resume} download><Download />Download resume</a>
          </div>
        </div>
        <dl className="hero-facts">
          {facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.href ? <a href={f.href}>{f.value}</a> : f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
