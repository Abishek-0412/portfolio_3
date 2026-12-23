import { useEffect, useRef, useState } from "react";
import { gsap, motionOk } from "../lib/motion";
import { Silk, type SilkColors } from "../lib/silk";

/** `mid` is the height the threads flow at, 0 (top) to 1 (bottom). `colors` must be a stable reference. */
export function SilkThreads({ colors, mid }: { colors: SilkColors; mid: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const [animated] = useState(motionOk);

  useEffect(() => {
    const canvas = ref.current!;
    const silk = Silk.create(canvas, colors, mid);
    if (!silk) return;
    const animate = motionOk();
    let onScreen = false;
    let intro: gsap.core.Tween | undefined;
    const target = { x: -999, y: -999, force: 0 };

    const tick = (_: number, delta: number) => {
      if (!onScreen || pausedRef.current) return;
      const ease = 1 - Math.exp(-delta / 140);
      silk.time += Math.min(delta, 60) / 1000;
      silk.mouse.x += (target.x - silk.mouse.x) * ease;
      silk.mouse.y += (target.y - silk.mouse.y) * ease;
      silk.mouse.force += (target.force - silk.mouse.force) * ease;
      silk.render();
    };
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      if (onScreen && animate) intro ??= gsap.to(silk, { draw: 1, duration: 2.6, ease: "power2.inOut" });
    });
    const ro = new ResizeObserver(() => silk.resize());
    const host = canvas.closest<HTMLElement>("[data-silk]")!;
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const next = { x: e.clientX - r.left, y: e.clientY - r.top };
      if (target.force === 0 && silk.mouse.force < 0.05) Object.assign(silk.mouse, next);
      Object.assign(target, next, { force: 1 });
    };
    const leave = () => { target.force = 0; };

    if (animate) {
      gsap.ticker.add(tick);
      host.addEventListener("pointermove", move);
      host.addEventListener("pointerleave", leave);
    } else {
      silk.draw = 1;
    }
    io.observe(canvas);
    ro.observe(canvas);
    return () => {
      intro?.kill();
      gsap.ticker.remove(tick);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      io.disconnect();
      ro.disconnect();
      silk.destroy();
    };
  }, [colors, mid]);

  const toggle = () => {
    pausedRef.current = !paused;
    setPaused(!paused);
  };

  return (
    <>
      <canvas ref={ref} className="silk" aria-hidden="true" />
      {animated && (
        <button type="button" className="silk-toggle" onClick={toggle} aria-label={paused ? "Play background motion" : "Pause background motion"}>
          <svg viewBox="0 0 20 20" aria-hidden="true">
            {paused ? <path d="M7 4.5v11l8.5-5.5z" fill="currentColor" /> : <path d="M7 5v10M13 5v10" />}
          </svg>
        </button>
      )}
    </>
  );
}
