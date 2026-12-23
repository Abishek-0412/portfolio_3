import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "../lib/motion";

export function Portrait() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap
          .timeline({ defaults: { duration: 1.4, ease: "expo.out" }, scrollTrigger: { trigger: ref.current, start: "top 78%", once: true } })
          .from(ref.current, { clipPath: "inset(100% 0% 0% 0% round 20px)" })
          .from("img", { scale: 1.18 }, "<");
      });
    },
    { scope: ref },
  );

  return (
    <div className="portrait" ref={ref}>
      <img src="/abishek-portrait.webp" width={800} height={1200} alt="Abishek N in a navy blazer, standing in an office" />
    </div>
  );
}
