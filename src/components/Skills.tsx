import { useEffect, useRef, useState, type CSSProperties } from "react";
import { skills } from "../data";
import { motionOk } from "../lib/motion";
import type { Pile } from "../lib/pile";

const COLORS = [["#2a1bb0", "#fff"], ["#cf0f55", "#fff"], ["#ffffff", "#170c47"], ["#005f55", "#fff"], ["#170c47", "#fff"]];
const color = (i: number) => ({ "--pill": COLORS[i][0], "--pill-text": COLORS[i][1] }) as CSSProperties;

export function Skills() {
  const pitRef = useRef<HTMLDivElement>(null);
  const pileRef = useRef<Pile | null>(null);
  const [animated] = useState(motionOk);
  const [mode, setMode] = useState<"waiting" | "pile" | "sorted">(animated ? "waiting" : "sorted");
  const modeRef = useRef(mode);

  const change = (next: "pile" | "sorted") => {
    modeRef.current = next;
    setMode(next);
  };

  useEffect(() => {
    if (!animated) return;
    const pit = pitRef.current!;
    let alive = true;
    let width = window.innerWidth;

    // The physics code loads only once the section is near. Pill sizes depend on the web font.
    const start = async () => {
      const [{ Pile }] = await Promise.all([import("../lib/pile"), document.fonts.ready]);
      if (!alive || pileRef.current) return;
      pileRef.current = new Pile(pit, [...pit.querySelectorAll<HTMLElement>(".pill")]);
      pileRef.current.onScreen = true;
      pileRef.current.drop(true);
      change("pile");
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (pileRef.current) pileRef.current.onScreen = e.isIntersecting;
        else if (e.isIntersecting) start().catch(() => alive && change("sorted"));
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(pit);
    const resize = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      if (modeRef.current === "pile") pileRef.current?.drop(true);
    };
    window.addEventListener("resize", resize);
    return () => {
      alive = false;
      io.disconnect();
      window.removeEventListener("resize", resize);
      pileRef.current?.destroy();
      pileRef.current = null;
    };
  }, [animated]);

  const toggle = () => {
    if (mode === "pile") {
      pileRef.current?.sort();
      change("sorted");
    } else {
      pileRef.current?.drop(false);
      change("pile");
    }
  };

  return (
    <section className="skills" id="skills" data-mode={mode}>
      <div className="wrap">
        <div className="skills-head">
          <h2>What I work with</h2>
          {animated && (
            <button type="button" className="btn" onClick={toggle}>{mode === "sorted" ? "Drop them again" : "Sort by type"}</button>
          )}
        </div>
        <div className="pit" ref={pitRef}>
          {animated && (
            <ul className="skills-key" aria-hidden="true">
              {skills.map((s, i) => <li key={s.group} style={color(i)}>{s.group}</li>)}
            </ul>
          )}
          {skills.map((s, i) => (
            <div className="pit-group" key={s.group} style={color(i)}>
              <h3>{s.group}</h3>
              <ul>{s.items.map((item) => <li className="pill" key={item}>{item}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
