import Lenis from "lenis";
import { useEffect } from "react";
import { About } from "./components/About";
import { AiWork } from "./components/AiWork";
import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Faq } from "./components/Faq";
import { Hero } from "./components/Hero";
import { HowIBuild } from "./components/HowIBuild";
import { Nav } from "./components/Nav";
import { OwnProjects } from "./components/OwnProjects";
import { Skills } from "./components/Skills";
import { Work } from "./components/Work";
import { gsap, motionOk, ScrollTrigger } from "./lib/motion";

export default function App() {
  useEffect(() => {
    if (!motionOk()) return;
    const lenis = new Lenis({ lerp: 0.11, anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  // Font loading, project panels and questions all change the page height, which moves every scroll trigger.
  useEffect(() => {
    let timer = 0;
    const ro = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    });
    ro.observe(document.body);
    return () => {
      clearTimeout(timer);
      ro.disconnect();
    };
  }, []);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Work />
        <Experience />
        <HowIBuild />
        <AiWork />
        <OwnProjects />
        <Skills />
        <Faq />
      </main>
      <Contact />
    </>
  );
}
