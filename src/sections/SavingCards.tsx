import { Reveal } from "../components/Reveal";
import { Button } from "../components/Button";
import { savingCards } from "../data/content";
import styles from "./SavingCards.module.css";

export function SavingCards() {
  return (
    <section className={styles.section} aria-label="Savings">
      <div className="container">
        <div className={styles.row}>
          {savingCards.map((card, i) => (
            <Reveal key={i} delay={i * 0.1} className={styles.cardWrap}>
              <article className={styles.card} data-theme={card.theme}>
                <div className={styles.content}>
                  <span className={styles.badge}>{card.discount}</span>
                  <h3 className={styles.title}>{card.title}</h3>
                  <p className={styles.desc}>{card.description}</p>
                  <Button variant="light" href="#products">
                    {card.cta}
                  </Button>
                </div>
                <div className={styles.media}>
                  <img src={card.image} alt="" loading="lazy" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
