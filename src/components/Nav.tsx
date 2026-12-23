import { useEffect, useState } from "react";
import { profile } from "../data";
import { sections } from "../sections";

const links = [...sections, { href: "#contact", label: "Contact" }];

export function Nav() {
  const [state, setState] = useState<"top" | "shown" | "hidden">("top");

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 40) setState("top");
      else if (Math.abs(y - last) > 6) setState(y > last ? "hidden" : "shown");
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => document.getElementById("menu")?.hidePopover?.();

  return (
    <header className="nav" data-state={state}>
      <a className="nav-name" href="#main">Abishek N</a>
      <nav className="nav-links" aria-label="Sections">
        {links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
      </nav>
      <a className="nav-resume" href={profile.resume} download>Resume</a>
      <button className="nav-menu" type="button" popoverTarget="menu">Menu</button>
      <nav id="menu" className="menu" popover="auto" aria-label="Menu">
        {links.map((l) => <a key={l.href} href={l.href} onClick={closeMenu}>{l.label}</a>)}
      </nav>
    </header>
  );
}
