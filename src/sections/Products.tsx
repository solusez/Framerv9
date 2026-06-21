import { Reveal } from "../components/Reveal";
import { Button } from "../components/Button";
import { products } from "../data/products";
import { productsHeading } from "../data/content";
import styles from "./Products.module.css";

export function Products() {
  return (
    <section className={`section ${styles.section}`} id="products">
      <div className="container">
        <div className={styles.head}>
          <Reveal className={styles.headText}>
            <h2 className={styles.title}>{productsHeading.title}</h2>
            <p className={styles.desc}>{productsHeading.description}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <Button variant="dark" href="#products">
              {productsHeading.cta}
            </Button>
          </Reveal>
        </div>

        <div className={styles.grid}>
          {products.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 0.08} className={styles.cardWrap}>
              <article className={styles.card}>
                <img className={styles.img} src={p.image} alt={p.name} loading="lazy" />
                <span className={styles.cat}>{p.category}</span>
                <div className={styles.overlay}>
                  <h3 className={styles.name}>{p.name}</h3>
                  <span className={styles.price}>${p.price}</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
