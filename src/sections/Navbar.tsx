import { useState, useEffect } from "react";
import { Icon } from "../components/Icon";
import { navLinks } from "../data/content";
import styles from "./Navbar.module.css";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={styles.header}>
      <nav className={`${styles.pill} ${scrolled ? styles.scrolled : ""}`}>
        <a href="#home" className={styles.logo} aria-label="Lumier home">
          LUMI<span className={styles.accent}>E</span>R
        </a>

        <ul className={styles.links}>
          {navLinks.map((l) => (
            <li key={l.label}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <button className={styles.iconBtn} aria-label="Cart">
            <Icon name="cart" size={18} />
            <span className={styles.badge}>0</span>
          </button>
          <button
            className={styles.iconBtn}
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} size={18} />
          </button>
        </div>
      </nav>

      {open && (
        <div className={styles.mobileMenu}>
          {navLinks.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
