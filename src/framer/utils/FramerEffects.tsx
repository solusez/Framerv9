/**
 * FramerEffects — infinite loop animations from the Framer export.
 *
 * The bundled runtime's withFX HOC is a no-op, so the float / zoom loops
 * are re-implemented here via WAAPI. Scroll-reveal + appear effects and the
 * frozen Tickers are handled in FramerFixes.tsx. Mount once at the page root.
 */
"use client";
import { useEffect } from "react";

interface LoopSpec {
  selector: string;
  keyframes: Keyframe[];
  duration: number;
  easing?: string;
  pauseOffscreen?: boolean;
}

const LOOP_SPECS: LoopSpec[] = [
  // gentle float (hero accents)
  {
    selector: ".framer-xmt2mv",
    keyframes: [
      { transform: "translateX(0) translateY(0)" },
      { transform: "translateX(-10px) translateY(-10px)" },
    ],
    duration: 2000,
    easing: "cubic-bezier(0.44, 0, 0.56, 1)",
    pauseOffscreen: false,
  },
  // slow zoom (background image)
  {
    selector: ".framer-1i3vajw",
    keyframes: [{ transform: "scale(1)" }, { transform: "scale(1.1)" }],
    duration: 5000,
    easing: "cubic-bezier(0.44, 0, 0.56, 1)",
    pauseOffscreen: true,
  },
];

export default function FramerEffects() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];

    for (const spec of LOOP_SPECS) {
      const targets = document.querySelectorAll<HTMLElement>(spec.selector);
      const anims: Animation[] = [];
      targets.forEach((el) => {
        anims.push(
          el.animate(spec.keyframes, {
            duration: spec.duration,
            easing: spec.easing,
            iterations: Infinity,
            direction: "alternate",
          }),
        );
      });
      if (spec.pauseOffscreen) {
        const io = new IntersectionObserver(
          (entries) => {
            for (const e of entries) {
              const i = Array.from(targets).indexOf(e.target as HTMLElement);
              if (i < 0) continue;
              if (e.isIntersecting) anims[i]?.play();
              else anims[i]?.pause();
            }
          },
          { threshold: 0 },
        );
        targets.forEach((el) => io.observe(el));
        cleanups.push(() => io.disconnect());
      }
      cleanups.push(() => anims.forEach((a) => a.cancel()));
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
