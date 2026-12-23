import { experience, ownProjects, profile } from "../data";
import type { SilkColors } from "../lib/silk";
import { sections } from "../sections";
import { ArrowOut, Download, Mail } from "./icons";
import { SilkThreads } from "./SilkThreads";

const colors: SilkColors = [["#7a68ff", "#4a35e0"], ["#ff4d8d", "#e3155f"], ["#ffb31f", "#ffd98a"]];

function OutLink({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {label}<span className="sr"> (opens in a new tab)</span><ArrowOut />
    </a>
  );
}

export function Contact() {
  return (
    <footer className="contact" id="contact" data-silk>
      <SilkThreads colors={colors} mid={0.42} />
      <div className="contact-body">
        <div className="contact-main">
          <h2>Let’s talk</h2>
          <p>Hiring a senior full stack developer or a developer lead, or have a platform to build? Send me an email.</p>
          <div className="actions">
            <a className="btn btn-solid" href={`mailto:${profile.email}`}><Mail />{profile.email}</a>
            <a className="btn" href={profile.resume} download><Download />Resume</a>
          </div>
        </div>
        <nav className="contact-cols" aria-label="Footer">
          <div>
            <h3>On this page</h3>
            <ul>{sections.map((s) => <li key={s.href}><a href={s.href}>{s.label}</a></li>)}</ul>
          </div>
          <div>
            <h3>Own projects</h3>
            <ul>{ownProjects.map((p) => <li key={p.name}><OutLink href={p.links[0].href} label={p.name} /></li>)}</ul>
          </div>
          <div>
            <h3>Elsewhere</h3>
            <ul>{profile.socials.map((s) => <li key={s.href}><OutLink href={s.href} label={s.label} /></li>)}</ul>
          </div>
        </nav>
        <div className="contact-end">
          <p>Abishek N, Developer Lead at {experience.company}, {profile.location}</p>
          <a href="#main">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
