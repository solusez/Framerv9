import { Reveal } from "../components/Reveal";
import { Button } from "../components/Button";
import { Icon } from "../components/Icon";
import { cta, footer, brand } from "../data/content";
import styles from "./CtaFooter.module.css";

const socialIcon = (label: string) =>
  label === "X" ? "x" : label === "Facebook" ? "facebook" : label === "LinkedIn" ? "linkedin" : "instagram";

export function CtaFooter() {
  return (
    <footer className={styles.root}>
      <div className="container">
        {/* Newsletter CTA */}
        <Reveal className={styles.cta}>
          <div className={styles.ctaMedia}>
            <img src={cta.image} alt="Lumier skincare" loading="lazy" />
          </div>
          <div className={styles.ctaBody}>
            <h2 className={styles.ctaTitle}>{cta.title}</h2>
            <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
              <input
                className={styles.input}
                type="email"
                placeholder={cta.placeholder}
                aria-label="Email address"
              />
              <Button variant="peach" type="submit" arrow={false}>
                {cta.button}
              </Button>
            </form>
          </div>
        </Reveal>

        {/* Feature highlights */}
        <div className={styles.features}>
          {cta.features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.07} className={styles.featureWrap}>
              <article className={styles.feature}>
                <h4 className={styles.featureTitle}>{f.title}</h4>
                <p className={styles.featureDesc}>{f.description}</p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Footer columns */}
        <div className={styles.footerMain}>
          {footer.columns.map((col) => (
            <nav className={styles.linkCol} key={col.title}>
              <h5 className={styles.colTitle}>{col.title}</h5>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className={styles.aboutCol}>
            <h5 className={styles.colTitle}>About</h5>
            <p className={styles.about}>{footer.about}</p>
          </div>

          <div className={styles.socialCol}>
            <h5 className={styles.colTitle}>Social</h5>
            <div className={styles.social}>
              {footer.social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon name={socialIcon(s.label)} size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Giant wordmark */}
        <img className={styles.wordmark} src={footer.wordmark} alt={brand.name} />

        <div className={styles.bottomBar}>
          <span>
            {footer.credit.by} <strong>{footer.credit.name}</strong>
          </span>
          <a href="#">{footer.credit.legal}</a>
        </div>
      </div>
    </footer>
  );
}
