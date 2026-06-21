import type { CSSProperties, ReactNode } from "react";
import { useInView } from "../hooks/useInView";

interface RevealProps {
  children: ReactNode;
  delay?: number; // seconds
  y?: number;
  scale?: number;
  duration?: number;
  className?: string;
  style?: CSSProperties;
}

/** Scroll-reveal wrapper mirroring Framer's fade + rise/scale entrance
 *  (1.5s easeOutExpo). Always ends fully visible. */
export function Reveal({
  children,
  delay = 0,
  y = 48,
  scale = 1,
  duration = 0.9,
  className,
  style,
}: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const hiddenTransform = `translateY(${y}px)${scale !== 1 ? ` scale(${scale})` : ""}`;
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "none" : hiddenTransform,
        transition: `opacity ${duration}s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform ${duration}s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
        willChange: "opacity, transform",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
