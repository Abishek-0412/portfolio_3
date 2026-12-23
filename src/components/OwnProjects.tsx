import { useEffect, useRef, useState } from "react";
import { ownProjects, type OwnProject } from "../data";
import { ScrollTrigger } from "../lib/motion";
import { ArrowOut } from "./icons";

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
      <img src={v.src} alt={v.alt} loading="lazy" />
    </div>
  );
}

export function OwnProjects() {
  const [open, setOpen] = useState(0);
  const mounted = useRef(false);

  // Panel heights differ, so later scroll positions must be measured again.
  useEffect(() => {
    if (mounted.current) ScrollTrigger.refresh();
    mounted.current = true;
  }, [open]);

  return (
    <section className="own wrap" id="own">
      <header>
        <h2>Projects of my own</h2>
        <p>Built independently, outside company work.</p>
      </header>
      <div className="own-grid">
        {ownProjects.map((p, i) => (
          <div className="own-item" key={p.name}>
            <h3>
              <button type="button" aria-expanded={open === i} aria-controls={`own-${i}`} onClick={() => setOpen(i)}>
                <span className="own-name">{p.name}</span>
                <span className="own-status">{p.status.replace(" · ", ", ")}</span>
              </button>
            </h3>
            <div className="own-panel" id={`own-${i}`} hidden={open !== i}>
              <Visual project={p} />
              <div className="own-body">
                <div>
                  <p className="own-tagline">{p.tagline}</p>
                  <p>{p.description}</p>
                  <p className="own-meta">{p.platform.replaceAll(" · ", ", ")}. {p.tags.join(", ")}.</p>
                  <div className="own-links">
                    {p.links.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                        {l.label}<span className="sr"> for {p.name}, opens in a new tab</span><ArrowOut />
                      </a>
                    ))}
                  </div>
                </div>
                <ul>{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
