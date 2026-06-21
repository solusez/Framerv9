import { Marquee } from "../components/Marquee";
import { Reveal } from "../components/Reveal";
import { Icon } from "../components/Icon";
import { testimonials } from "../data/testimonials";
import { reviewsHeading } from "../data/content";
import type { Testimonial } from "../types";
import styles from "./Testimonials.module.css";

function Stars({ n }: { n: number }) {
  return (
    <span className={styles.stars} aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Icon
          key={i}
          name="star"
          size={15}
          className={i < n ? styles.starOn : styles.starOff}
        />
      ))}
    </span>
  );
}

function Card({ t }: { t: Testimonial }) {
  return (
    <article className={styles.card}>
      <span className={styles.qmark}>
        <Icon name="quote" size={32} />
      </span>
      <p className={styles.quote}>{t.quote}</p>
      <div className={styles.footer}>
        <div className={styles.meta}>
          <Stars n={t.rating} />
          <span className={styles.name}>{t.name}</span>
        </div>
        <img className={styles.avatar} src={t.avatar} alt={t.name} />
      </div>
    </article>
  );
}

export function Testimonials() {
  const rowA = testimonials.slice(0, 6);
  const rowB = testimonials.slice(6, 12);
  return (
    <section className={`section ${styles.section}`} id="reviews">
      <div className="container">
        <Reveal className={styles.head}>
          <h2 className={styles.title}>{reviewsHeading.title}</h2>
          <p className={styles.desc}>{reviewsHeading.description}</p>
        </Reveal>
      </div>

      <div className={styles.rows}>
        <Marquee speed={40} gap={22} pauseOnHover>
          {rowA.map((t, i) => (
            <Card key={i} t={t} />
          ))}
        </Marquee>
        <Marquee speed={40} gap={22} reverse pauseOnHover>
          {rowB.map((t, i) => (
            <Card key={i} t={t} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
