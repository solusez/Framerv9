import { useState } from "react";
import { Button } from "../components/Button";
import { Icon } from "../components/Icon";
import { hero } from "../data/content";
import styles from "./Hero.module.css";

export function Hero() {
  const [active, setActive] = useState(0);
  const slide = hero.slides[active];
  const go = (dir: number) =>
    setActive((a) => (a + dir + hero.slides.length) % hero.slides.length);

  return (
    <section className={styles.hero} id="home">
      <div
        className={styles.bg}
        style={{ backgroundImage: `url(${hero.background})` }}
      />
      <div className={styles.overlay} />

      <div className={styles.inner}>
        <h1 className={styles.title}>
          {hero.title.join(" ")}
        </h1>

        <img className={styles.jar} src={hero.jar} alt="LUMIER cream jar" />

        <div className={styles.bottom}>
          <div className={styles.left}>
            <p className={styles.subtitle}>{hero.subtitle}</p>
            <Button variant="dark" href="#products">
              {hero.cta}
            </Button>
          </div>

          <div className={styles.right}>
            <div className={styles.carouselControl}>
              <button aria-label="Previous" onClick={() => go(-1)}>
                <Icon name="chevronLeft" size={16} />
              </button>
              <span className={styles.line} />
              <span className={styles.index}>{slide.index}</span>
              <span className={styles.line} />
              <button aria-label="Next" onClick={() => go(1)}>
                <Icon name="chevronRight" size={16} />
              </button>
            </div>

            <div className={styles.card}>
              <p className={styles.cardTitle}>{slide.title}</p>
              <img className={styles.cardImg} src={slide.image} alt={slide.title} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
