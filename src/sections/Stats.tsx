import { Marquee } from "../components/Marquee";
import { Icon } from "../components/Icon";
import { stats } from "../data/content";
import styles from "./Stats.module.css";

export function Stats() {
  const row = [...stats, ...stats];
  return (
    <section className={styles.stats} aria-label="Lumier in numbers">
      <Marquee speed={45} gap={0}>
        {row.map((s, i) => (
          <div className={styles.item} key={i}>
            <span className={styles.icon}>
              <Icon name={s.icon} size={26} />
            </span>
            <span className={styles.text}>
              <span className={styles.value}>{s.value}</span>
              <span className={styles.label}>{s.label}</span>
            </span>
          </div>
        ))}
      </Marquee>
    </section>
  );
}
