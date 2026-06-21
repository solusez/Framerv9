import { useState } from "react";
import { Reveal } from "../components/Reveal";
import { Button } from "../components/Button";
import { Icon } from "../components/Icon";
import { faqContent } from "../data/content";
import styles from "./Faq.module.css";

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className={`section ${styles.section}`} id="faqs">
      <div className="container">
        <Reveal className={styles.head}>
          <h2 className={styles.title}>{faqContent.title}</h2>
          <p className={styles.desc}>{faqContent.description}</p>
        </Reveal>

        <div className={styles.grid}>
          <Reveal className={styles.list}>
            {faqContent.faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <div className={styles.item} key={i} data-open={isOpen}>
                  <button
                    className={styles.question}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                  >
                    <span>{f.question}</span>
                    <span className={styles.toggle}>
                      <Icon name={isOpen ? "close" : "plus"} size={16} />
                    </span>
                  </button>
                  <div className={styles.answerWrap} data-open={isOpen}>
                    <p className={styles.answer}>{f.answer}</p>
                  </div>
                </div>
              );
            })}
          </Reveal>

          <Reveal delay={0.1} className={styles.contactWrap}>
            <div className={styles.contact}>
              <span className={styles.contactIcon}>
                <Icon name="chat" size={32} />
              </span>
              <h3 className={styles.contactTitle}>{faqContent.contact.title}</h3>
              <p className={styles.contactDesc}>{faqContent.contact.description}</p>
              <Button variant="light" href="#">
                {faqContent.contact.cta}
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
