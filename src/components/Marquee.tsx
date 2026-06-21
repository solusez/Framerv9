import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./Marquee.module.css";

interface MarqueeProps {
  children: ReactNode;
  speed?: number; // px / second
  reverse?: boolean;
  gap?: number; // px
  pauseOnHover?: boolean;
  className?: string;
}

/** Seamless infinite marquee. Renders the row twice and shifts by exactly one
 *  group width + gap, so the loop has no visible seam. Speed is width-based so
 *  rows of different lengths scroll at a consistent pace. */
export function Marquee({
  children,
  speed = 60,
  reverse = false,
  gap = 24,
  pauseOnHover = false,
  className,
}: MarqueeProps) {
  const groupRef = useRef<HTMLDivElement>(null);
  const [shift, setShift] = useState(0);

  useEffect(() => {
    const measure = () => {
      const el = groupRef.current;
      if (el) setShift(el.offsetWidth + gap);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (groupRef.current) ro.observe(groupRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [gap, children]);

  const duration = shift > 0 ? shift / speed : 20;

  return (
    <div className={`${styles.viewport} ${className ?? ""}`}>
      <div
        className={styles.track}
        data-pause={pauseOnHover ? "" : undefined}
        style={{
          gap,
          animationDuration: `${duration}s`,
          animationDirection: reverse ? "reverse" : "normal",
          ["--shift" as string]: `-${shift}px`,
        }}
      >
        <div ref={groupRef} className={styles.group} style={{ gap }}>
          {children}
        </div>
        <div className={styles.group} style={{ gap }} aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
