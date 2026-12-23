import { useEffect, useRef } from "react";
import type { WorkLook } from "../lib/figures";
import { LineFigure } from "../lib/lineFigure";
import { gsap, motionOk } from "../lib/motion";

/** Line drawing for the active project. It turns with scroll and pointer, and morphs when `look` changes. */
export function ProjectFigure({ look }: { look: WorkLook }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const figureRef = useRef<LineFigure | null>(null);
  const lookRef = useRef(look);

  useEffect(() => {
    const canvas = ref.current!;
    const figure = LineFigure.create(canvas, lookRef.current);
    if (!figure) return;
    figureRef.current = figure;
    const animate = motionOk();
    const host = canvas.closest("section")!;
    const pointer = { x: 0, y: 0 };
    let onScreen = false;

    const tick = (_: number, delta: number) => {
      if (!onScreen) return;
      const ease = 1 - Math.exp(-delta / 160);
      const sway = Math.sin(window.scrollY / 420) * 0.4;
      figure.turn.x += (pointer.x * 0.5 + sway - figure.turn.x) * ease;
      figure.turn.y += (pointer.y * 0.35 - figure.turn.y) * ease;
      figure.render();
    };
    const move = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = 1 - (e.clientY / window.innerHeight) * 2;
    };
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; });
    const ro = new ResizeObserver(() => figure.resize());
    io.observe(canvas);
    ro.observe(canvas);
    if (animate) {
      gsap.ticker.add(tick);
      host.addEventListener("pointermove", move);
    }
    return () => {
      gsap.ticker.remove(tick);
      gsap.killTweensOf(figure);
      host.removeEventListener("pointermove", move);
      io.disconnect();
      ro.disconnect();
      figure.destroy();
      figureRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (lookRef.current === look) return;
    lookRef.current = look;
    const figure = figureRef.current;
    if (!figure) return;
    gsap.killTweensOf(figure);
    figure.show(look);
    if (motionOk()) {
      gsap.fromTo(figure, { morph: 0 }, { morph: 1, duration: 1.5, ease: "power3.inOut" });
    } else {
      figure.morph = 1;
      figure.render();
    }
  }, [look]);

  return <canvas ref={ref} aria-hidden="true" />;
}
