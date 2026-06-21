import { useCallback, useRef, useState } from "react";
import { Reveal } from "../components/Reveal";
import { Icon } from "../components/Icon";
import { compare } from "../data/content";
import styles from "./CompareSkin.module.css";

function BeforeAfter() {
  const [pos, setPos] = useState(52);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const update = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(2, Math.min(98, p)));
  }, []);

  return (
    <div
      className={styles.ba}
      ref={ref}
      onPointerDown={(e) => {
        dragging.current = true;
        (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
        update(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && update(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
    >
      <img className={styles.baImg} src={compare.after} alt="After" draggable={false} />
      <div className={styles.baClip} style={{ width: `${pos}%` }}>
        <img
          className={styles.baImg}
          src={compare.before}
          alt="Before"
          draggable={false}
          style={{ width: ref.current?.offsetWidth || "100%" }}
        />
      </div>
      <span className={`${styles.baLabel} ${styles.labelBefore}`}>Before</span>
      <span className={`${styles.baLabel} ${styles.labelAfter}`}>After</span>
      <div className={styles.handle} style={{ left: `${pos}%` }}>
        <div className={styles.knob}>
          <Icon name="chevronLeft" size={14} />
          <Icon name="chevronRight" size={14} />
        </div>
      </div>
    </div>
  );
}

export function CompareSkin() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <Reveal className={styles.head}>
          <span className={styles.badge}>{compare.badge}</span>
          <h2 className={styles.title}>{compare.title}</h2>
          <p className={styles.desc}>{compare.description}</p>
        </Reveal>

        <Reveal delay={0.1} y={60} scale={0.96}>
          <BeforeAfter />
        </Reveal>

        <div className={styles.cards}>
          {compare.cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08} className={styles.cardWrap}>
              <article className={styles.card}>
                <span className={styles.cardIcon}>
                  <Icon name={c.icon} size={22} />
                </span>
                <h4 className={styles.cardTitle}>{c.title}</h4>
                <p className={styles.cardDesc}>{c.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
