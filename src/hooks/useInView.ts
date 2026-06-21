import { useEffect, useRef, useState } from "react";

interface Options {
  threshold?: number;
  rootMargin?: string;
  /** Force-reveal after this delay even if the observer never fires (ms). */
  fallback?: number;
}

/** IntersectionObserver hook that flips `inView` true once (and stays).
 *  A hard fallback guarantees content never stays hidden. */
export function useInView<T extends HTMLElement = HTMLDivElement>(options: Options = {}) {
  const { threshold = 0.15, rootMargin = "0px 0px -8% 0px", fallback = 4000 } = options;
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let done = false;
    const reveal = () => {
      if (done) return;
      done = true;
      setInView(true);
    };
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          reveal();
          io.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    io.observe(el);
    const t = window.setTimeout(reveal, fallback);
    return () => {
      io.disconnect();
      clearTimeout(t);
    };
  }, [threshold, rootMargin, fallback]);

  return { ref, inView };
}
