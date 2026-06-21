import { Navbar } from "./sections/Navbar";
import { Hero } from "./sections/Hero";
import { Stats } from "./sections/Stats";
import { SavingCards } from "./sections/SavingCards";
import { Products } from "./sections/Products";
import { CompareSkin } from "./sections/CompareSkin";
import { Reels } from "./sections/Reels";
import { Testimonials } from "./sections/Testimonials";
import { Faq } from "./sections/Faq";
import { CtaFooter } from "./sections/CtaFooter";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <SavingCards />
        <Products />
        <CompareSkin />
        <Reels />
        <Testimonials />
        <Faq />
      </main>
      <CtaFooter />
    </>
  );
}
