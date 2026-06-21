import type { ReactNode } from "react";
import { Icon } from "./Icon";
import styles from "./Button.module.css";

interface ButtonProps {
  children: ReactNode;
  variant?: "light" | "dark" | "peach";
  href?: string;
  arrow?: boolean;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
}

export function Button({
  children,
  variant = "dark",
  href,
  arrow = true,
  onClick,
  className,
  type = "button",
}: ButtonProps) {
  const cls = `${styles.btn} ${styles[variant]} ${className ?? ""}`;
  const content = (
    <>
      <span className={styles.label}>{children}</span>
      {arrow && (
        <span className={styles.arrow}>
          <Icon name="arrowUpRight" size={16} />
        </span>
      )}
    </>
  );
  if (href) {
    return (
      <a className={cls} href={href} onClick={onClick}>
        {content}
      </a>
    );
  }
  return (
    <button className={cls} type={type} onClick={onClick}>
      {content}
    </button>
  );
}
