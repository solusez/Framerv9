import { type ReactNode } from "react";

import ResponsiveWrapper from "./framer/utils/ResponsiveWrapper";
import LayoutIsland from "./framer/utils/LayoutIsland";
import FramerEffects from "./framer/utils/FramerEffects";
import FramerFixes from "./framer/utils/FramerFixes";

import Content from "./framer/Content.js";
import HeroSectionPure from "./framer/HeroSectionPure.js";
import AboutPure from "./framer/AboutPure.js";
import SavingCardsPure from "./framer/SavingCardsPure.js";
import RecentProductsPure from "./framer/RecentProductsPure.js";
import CompareSkinPure from "./framer/CompareSkinPure.js";
import ReelsPure from "./framer/ReelsPure.js";
import TestimonialPure from "./framer/TestimonialPure.js";
import FaqContainerPure from "./framer/FaqContainerPure.js";
import CtaCompletPure from "./framer/CtaCompletPure.js";

// Phone: 0–809 · Tablet: 810–1199 · Desktop: 1200+  (Framer canvas breakpoints)
const sectionVariants = { base: "Phone", md: "Tablet", lg: "Desktop" } as const;

/** Scroll-reveal wrapper. Visibility is driven by a self-contained
 *  IntersectionObserver in FramerFixes (adds `.is-revealed`); CSS in
 *  globals.css handles the fade + rise and a hard fallback guarantees the
 *  content always ends fully visible. */
function Reveal({ children }: { children: ReactNode }) {
  return <div data-reveal>{children}</div>;
}

export default function App() {
  return (
    <div className="lumier-page">
      {/* Header — floats over the hero (centered glassy pill), matching the
          published site (left-centered, ~20px from top). */}
      <div className="lumier-nav">
        <LayoutIsland>
          <ResponsiveWrapper
            Component={Content}
            variants={{ base: "Mobile default", lg: "Desktop Default" }}
          />
        </LayoutIsland>
      </div>

      <LayoutIsland>
        <ResponsiveWrapper Component={HeroSectionPure} variants={sectionVariants} />
      </LayoutIsland>

      <Reveal>
        <LayoutIsland>
          <ResponsiveWrapper Component={AboutPure} variants={sectionVariants} />
        </LayoutIsland>
      </Reveal>

      <Reveal>
        <LayoutIsland>
          <ResponsiveWrapper Component={SavingCardsPure} variants={sectionVariants} />
        </LayoutIsland>
      </Reveal>

      <Reveal>
        <LayoutIsland>
          <ResponsiveWrapper Component={RecentProductsPure} variants={sectionVariants} />
        </LayoutIsland>
      </Reveal>

      <Reveal>
        <LayoutIsland>
          <ResponsiveWrapper Component={CompareSkinPure} variants={sectionVariants} />
        </LayoutIsland>
      </Reveal>

      <Reveal>
        <LayoutIsland>
          <ResponsiveWrapper Component={ReelsPure} variants={sectionVariants} />
        </LayoutIsland>
      </Reveal>

      <Reveal>
        <LayoutIsland>
          <ResponsiveWrapper Component={TestimonialPure} variants={sectionVariants} />
        </LayoutIsland>
      </Reveal>

      <Reveal>
        <LayoutIsland>
          <ResponsiveWrapper Component={FaqContainerPure} variants={sectionVariants} />
        </LayoutIsland>
      </Reveal>

      <Reveal>
        <div className="lumier-cta-wrap">
          <LayoutIsland>
            <ResponsiveWrapper
              Component={CtaCompletPure}
              variants={{ base: "Mobile", md: "Tablet", lg: "Variant 1" }}
            />
          </LayoutIsland>
        </div>
      </Reveal>

      <FramerFixes />
      <FramerEffects />
    </div>
  );
}
