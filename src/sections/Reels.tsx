import { useRef } from "react";
import { Reveal } from "../components/Reveal";
import { Icon } from "../components/Icon";
import { reelsContent } from "../data/content";
import styles from "./Reels.module.css";

export function Reels() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => {
    trackRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <Reveal className={styles.head}>
          <span className={styles.badge}>{reelsContent.badge}</span>
          <h2 className={styles.title}>{reelsContent.title}</h2>
          <p className={styles.desc}>{reelsContent.description}</p>
          <div className={styles.controls}>
            <button aria-label="Previous" onClick={() => scroll(-1)}>
              <Icon name="chevronLeft" size={18} />
            </button>
            <button aria-label="Next" onClick={() => scroll(1)}>
              <Icon name="chevronRight" size={18} />
            </button>
          </div>
        </Reveal>
      </div>

      <Reveal y={60} className={styles.trackWrap}>
        <div className={styles.track} ref={trackRef}>
          {reelsContent.reels.map((r) => (
            <div className={styles.reel} key={r.id}>
              <video
                src={r.video}
                muted
                loop
                autoPlay
                playsInline
                preload="metadata"
              />
              <span className={styles.play}>
                <Icon name="play" size={20} />
              </span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
