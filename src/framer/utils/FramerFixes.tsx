/**
 * FramerFixes — repairs the runtime gaps in the Framer "Pure" export so the
 * page renders and behaves like the published Lumier site:
 *
 *   1. Collapsed sections. Some top-level sections (e.g. the Hero) place their
 *      content in an absolutely-positioned child with a `height:auto` root, so
 *      the root collapses to 0 and the content overflows. We measure the real
 *      content height and pin the root to it (re-checked on resize).
 *
 *   2. Frozen Tickers (marquees). Framer's Ticker animates via a runtime RAF
 *      loop the export strips, leaving stat / saving-card / testimonial rows
 *      frozen off-screen. We neutralize the stuck per-item transforms and drive
 *      each track with a seamless WAAPI marquee.
 *
 *   3. Stuck appear states. The runtime bakes `opacity:0` onto elements whose
 *      entrance the no-op withFX never plays. A sweep forces them visible.
 *
 *   4. Scroll reveals. A self-contained IntersectionObserver adds `.is-revealed`
 *      to `[data-reveal]` wrappers (CSS handles the fade + rise). A hard fallback
 *      reveals everything after a timeout so nothing can ever stay hidden.
 *
 * Mount once at the page root.
 */
"use client";
import { useEffect } from "react";

const MARQUEE_SPEED = 50; // px / second

export default function FramerFixes() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];

    // ── 1) Pin collapsed section roots to their real content height ──────────
    const fixCollapsed = () => {
      const page = document.querySelector<HTMLElement>(".lumier-page");
      if (!page) return;
      Array.from(page.children).forEach((child) => {
        const root = (child as HTMLElement).hasAttribute("data-reveal")
          ? ((child as HTMLElement).firstElementChild as HTMLElement | null)
          : (child as HTMLElement);
        if (!root) return;
        // already cleared a manual height when wide enough
        if (root.dataset.heightFixed && root.offsetHeight > 24) return;
        if (root.offsetHeight >= 24) return;
        let maxH = 0;
        root.querySelectorAll<HTMLElement>(":scope > *, :scope > * > *").forEach((d) => {
          maxH = Math.max(maxH, d.offsetHeight);
        });
        if (maxH > 80) {
          root.style.height = `${maxH}px`;
          root.dataset.heightFixed = "1";
        }
      });
    };

    // ── 3) Force runtime-stuck hidden content visible ────────────────────────
    const forceVisible = () => {
      document
        .querySelectorAll<HTMLElement>("[data-framer-appear-id]")
        .forEach((el) => {
          if (getComputedStyle(el).opacity === "0") el.style.opacity = "1";
        });
      document.querySelectorAll<HTMLElement>('[style*="opacity"]').forEach((el) => {
        if (el.style.opacity !== "0") return;
        if (el.hasAttribute("data-reveal")) return; // CSS reveal owns these
        if (el.classList.contains("ticker-item")) return;
        el.style.opacity = "1";
        const tf = el.style.transform;
        if (
          /scale\(0?\.\d|scale\(0\)/.test(tf) ||
          /translateY\(\s*-?\d/.test(tf) ||
          /translate3d\(0px,\s*-?\d/.test(tf)
        ) {
          el.style.transform = "none";
        }
      });
    };

    // ── 4) Scroll reveals (self-contained, always end visible) ───────────────
    const revealTargets = () =>
      Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const revealIO = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-revealed");
            revealIO.unobserve(e.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -8% 0px" },
    );
    revealTargets().forEach((el) => revealIO.observe(el));
    // hard safety: reveal everything regardless after a short delay
    const revealAll = () => revealTargets().forEach((el) => el.classList.add("is-revealed"));
    const revealFallback = window.setTimeout(revealAll, 3500);

    // ── 2) Drive the marquees ────────────────────────────────────────────────
    const style = document.createElement("style");
    style.setAttribute("data-framer-fixes", "");
    style.textContent = `.ticker-item{transform:none !important;}`;
    document.head.appendChild(style);

    const tickerAnims: Animation[] = [];
    const startTickers = () => {
      const tracks = new Set<HTMLElement>();
      document.querySelectorAll<HTMLElement>(".ticker-item").forEach((it) => {
        if (it.parentElement) tracks.add(it.parentElement);
      });
      let i = 0;
      tracks.forEach((track) => {
        if (track.dataset.tickerDriven) return;
        const half = track.scrollWidth / 2;
        if (!half || half < 10) return;
        const reverse = i % 2 === 1;
        const from = reverse ? -half : 0;
        const to = reverse ? 0 : -half;
        const duration = (half / MARQUEE_SPEED) * 1000;
        const anim = track.animate(
          [{ transform: `translateX(${from}px)` }, { transform: `translateX(${to}px)` }],
          { duration, iterations: Infinity, easing: "linear" },
        );
        tickerAnims.push(anim);
        const io = new IntersectionObserver(
          (entries) => {
            for (const e of entries) e.isIntersecting ? anim.play() : anim.pause();
          },
          { threshold: 0 },
        );
        io.observe(track);
        cleanups.push(() => io.disconnect());
        track.dataset.tickerDriven = "1";
        i++;
      });
    };

    // ── run schedule ─────────────────────────────────────────────────────────
    const run = () => {
      fixCollapsed();
      forceVisible();
    };
    run();
    const timers = [200, 600, 1200, 2200, 3400].map((d) => window.setTimeout(run, d));
    const startTimers = [400, 1600].map((d) => window.setTimeout(startTickers, d));

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(forceVisible);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    let rt = 0;
    const onResize = () => {
      clearTimeout(rt);
      rt = window.setTimeout(() => {
        document
          .querySelectorAll<HTMLElement>('[data-height-fixed="1"]')
          .forEach((el) => {
            el.style.height = "";
            delete el.dataset.heightFixed;
          });
        fixCollapsed();
      }, 150);
    };
    window.addEventListener("resize", onResize);

    return () => {
      style.remove();
      revealIO.disconnect();
      clearTimeout(revealFallback);
      timers.forEach(clearTimeout);
      startTimers.forEach(clearTimeout);
      cancelAnimationFrame(raf);
      clearTimeout(rt);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      tickerAnims.forEach((a) => a.cancel());
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}
