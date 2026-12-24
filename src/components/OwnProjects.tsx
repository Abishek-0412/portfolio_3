import { useRef, useState, type CSSProperties } from "react";
import { ownProjects, type OwnProject } from "../data";
import { ArrowOut } from "./icons";

function Chevron({ isBack = false }: { isBack?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={isBack ? "M15 4 7 12l8 8" : "m9 4 8 8-8 8"} />
    </svg>
  );
}

function Visual({ project }: { project: OwnProject }) {
  const v = project.visual;
  if (v.kind === "terminal") {
    return (
      <div className="own-visual own-terminal">
        <ol>{v.lines.map((l) => <li key={l.text} data-t={l.t}>{l.text}</li>)}</ol>
      </div>
    );
  }
  return (
    <div className={`own-visual own-${v.frame}`}>
      <img src={v.src} alt={v.alt} loading="lazy" draggable={false} />
    </div>
  );
}

const COUNT = ownProjects.length;
/** How many places a project stands from the front, the short way round the ring. */
const offset = (i: number, active: number) => {
  const d = (((i - active) % COUNT) + COUNT) % COUNT;
  return d > COUNT / 2 ? d - COUNT : d;
};
const SWIPE = 45;

/** A ring of project screens in 3D. The front one is described below, and its colour fills the section. */
export function OwnProjects() {
  const [active, setActive] = useState(0);
  const from = useRef<number | null>(null);
  const swiped = useRef(false);
  const step = (by: number) => setActive((n) => (n + by + COUNT) % COUNT);

  const release = (x: number) => {
    const moved = from.current === null ? 0 : x - from.current;
    from.current = null;
    swiped.current = Math.abs(moved) > SWIPE;
    if (swiped.current) step(moved < 0 ? 1 : -1);
  };

  return (
    <section className="own" id="own" style={{ "--accent": ownProjects[active].accent } as CSSProperties}>
      <header className="own-head wrap">
        <div>
          <h2>Projects of my own</h2>
          <p>Built independently, outside company work.</p>
        </div>
        <div className="own-arrows">
          <button type="button" aria-label="Previous project" onClick={() => step(-1)}><Chevron isBack /></button>
          <button type="button" aria-label="Next project" onClick={() => step(1)}><Chevron /></button>
        </div>
      </header>

      <div
        className="own-stage"
        onPointerDown={(e) => { from.current = e.clientX; }}
        onPointerUp={(e) => release(e.clientX)}
        onPointerCancel={() => { from.current = null; }}
      >
        {ownProjects.map((p, i) => {
          const o = offset(i, active);
          return (
            <div
              className="own-slide"
              key={p.name}
              data-place={Math.min(2, Math.abs(o))}
              aria-hidden={o !== 0}
              style={{ "--o": o, "--far": Math.abs(o), "--accent": p.accent } as CSSProperties}
              onClick={() => { if (!swiped.current) setActive(i); }}
            >
              <Visual project={p} />
            </div>
          );
        })}
      </div>

      <div className="wrap">
        <ul className="own-names">
          {ownProjects.map((p, i) => (
            <li key={p.name}>
              <button type="button" aria-pressed={i === active} onClick={() => setActive(i)}>{p.name}</button>
            </li>
          ))}
        </ul>
        {/* All six share one grid cell, so the section keeps its height when the project changes. */}
        <div className="own-details" aria-live="polite">
          {ownProjects.map((p, i) => (
            <article className="own-detail" key={p.name} inert={i !== active}>
              <div>
                <h3>{p.name}</h3>
                <p className="own-status">{p.status.replace(" · ", ", ")}</p>
                <div className="own-links">
                  {p.links.map((l) => (
                    <a className="btn" key={l.href} href={l.href} target="_blank" rel="noreferrer">
                      {l.label}<span className="sr"> for {p.name}, opens in a new tab</span><ArrowOut />
                    </a>
                  ))}
                </div>
              </div>
              <div>
                <p className="own-tagline">{p.tagline}</p>
                <p>{p.description}</p>
              </div>
              <div>
                <ul className="own-points">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
                <p className="own-meta"><strong>{p.platform.replaceAll(" · ", ", ")}</strong>{p.tags.join(", ")}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
