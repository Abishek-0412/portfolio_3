import Matter from "matter-js";
import { gsap } from "./motion";

const { Bodies, Body, Composite, Constraint, Engine } = Matter;

type Item = { el: HTMLElement; body: Matter.Body; homeX: number; homeY: number };

/** Lets elements fall and pile up inside `pit`. Each one is only offset from its normal place in the layout. */
export class Pile {
  private pit: HTMLElement;
  private els: HTMLElement[];
  private engine = Engine.create({ enableSleeping: true, positionIterations: 12, velocityIterations: 8 });
  private items: Item[] = [];
  private grab: Matter.Constraint | null = null;
  private running = false;
  onScreen = false;

  constructor(pit: HTMLElement, els: HTMLElement[]) {
    this.pit = pit;
    this.els = els;
    gsap.ticker.add(this.tick);
    window.addEventListener("pointermove", this.move);
    window.addEventListener("pointerup", this.release);
    els.forEach((el) => el.addEventListener("pointerdown", this.take));
  }

  /** `fromTop`: rain in from above. Otherwise the tidy layout collapses where it stands. */
  drop(fromTop: boolean) {
    gsap.killTweensOf([this.pit, ...this.els]);
    gsap.set(this.els, { clearProps: "transform" });
    gsap.set(this.pit, { clearProps: "height" });
const natural = this.pit.offsetHeight;
    const origin = this.pit.getBoundingClientRect();
    const width = document.documentElement.clientWidth;
    const left = -origin.left;
    // Just deep enough for the settled pile plus some room to throw.
    const area = this.els.reduce((sum, el) => sum + el.offsetWidth * el.offsetHeight, 0);
    const height = Math.min(natural, (area / width) * 1.35 + 170);

    Composite.clear(this.engine.world, false);
    this.items = this.els.map((el, i) => {
      const r = el.getBoundingClientRect();
      const homeX = r.left - origin.left + r.width / 2;
      const homeY = r.top - origin.top + r.height / 2;
      const x = fromTop ? left + r.width / 2 + Math.random() * (width - r.width) : homeX;
      const y = fromTop ? -60 - i * 55 : homeY - (natural - height);
      const body = Bodies.rectangle(x, y, r.width, r.height, {
        chamfer: { radius: r.height / 2 - 1 },
        restitution: 0.35,
        friction: 0.25,
        angle: (Math.random() - 0.5) * (fromTop ? 0.7 : 0.1),
      });
      if (!fromTop) {
        Body.setVelocity(body, { x: (Math.random() - 0.5) * 34, y: -Math.random() * 12 });
        Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.12);
      }
      return { el, body, homeX, homeY };
    });
    const wall = { isStatic: true };
    Composite.add(this.engine.world, [
      Bodies.rectangle(left + width / 2, height + 100, width * 2, 200, wall),
      Bodies.rectangle(left - 100, 0, 200, 8000, wall),
      Bodies.rectangle(left + width + 100, 0, 200, 8000, wall),
      ...this.items.map((i) => i.body),
    ]);
    gsap.to(this.pit, { height, duration: fromTop ? 0 : 0.6, ease: "power2.out" });
    this.running = true;
    this.place();
  }

  /** Flies every element back to its normal place. */
  sort() {
    this.running = false;
    this.release();
    gsap.to(this.pit, { height: "auto", duration: 0.7, ease: "power3.inOut", clearProps: "height" });
    gsap.to(this.els, { x: 0, y: 0, rotation: 0, duration: 0.9, ease: "expo.out", stagger: 0.018, clearProps: "transform" });
  }

  destroy() {
    gsap.ticker.remove(this.tick);
    gsap.killTweensOf([this.pit, ...this.els]);
    gsap.set([this.pit, ...this.els], { clearProps: "all" });
    window.removeEventListener("pointermove", this.move);
    window.removeEventListener("pointerup", this.release);
    this.els.forEach((el) => el.removeEventListener("pointerdown", this.take));
    Engine.clear(this.engine);
  }

  private tick = (_: number, delta: number) => {
    if (!this.running || !this.onScreen || this.items.every((i) => i.body.isSleeping)) return;
    for (const { body } of this.items) {
      // A gentle pull back to level keeps the words readable.
      if (!body.isSleeping) Body.setAngularVelocity(body, body.angularVelocity - Math.sin(body.angle) * 0.012);
    }
    const step = Math.min(delta, 32) / 2;
    Engine.update(this.engine, step);
    Engine.update(this.engine, step);
    this.place();
  };

  private place() {
    for (const { el, body, homeX, homeY } of this.items) {
      gsap.set(el, { x: body.position.x - homeX, y: body.position.y - homeY, rotation: (body.angle * 180) / Math.PI });
    }
  }

  private point(e: PointerEvent) {
    const r = this.pit.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  private take = (e: PointerEvent) => {
    const item = this.items.find((i) => i.el === e.currentTarget);
    // Touch stays free for scrolling the page.
    if (!this.running || !item || e.pointerType !== "mouse") return;
    e.preventDefault();
    this.items.forEach((i) => Matter.Sleeping.set(i.body, false));
    const p = this.point(e);
    this.grab = Constraint.create({
      pointA: p,
      bodyB: item.body,
      pointB: { x: p.x - item.body.position.x, y: p.y - item.body.position.y },
      length: 0,
      stiffness: 0.12,
      damping: 0.1,
    });
    Composite.add(this.engine.world, this.grab);
  };

  private move = (e: PointerEvent) => {
    if (!this.grab) return;
    this.grab.pointA = this.point(e);
    if (this.grab.bodyB) Matter.Sleeping.set(this.grab.bodyB, false);
  };

  private release = () => {
    if (!this.grab) return;
    Composite.remove(this.engine.world, this.grab);
    this.grab = null;
  };
}
