import type { ReactNode } from 'react';
import styles from './Section.module.css';

interface SectionProps {
  id: string;
  title: string;
  /** Short text under the title, e.g. a count. */
  meta?: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
  /** Content that uses the gutter itself (tables, findings), so it spans the whole sheet. */
  bleed?: ReactNode;
}

/** A section of the sheet: its title hangs in the gutter and labels it for assistive tech. */
export function Section({ id, title, meta, actions, children, bleed }: SectionProps) {
  return (
    <section className={styles.section} aria-labelledby={id}>
      <header className={actions ? `${styles.side} ${styles.wide}` : styles.side}>
        <h2 id={id} className={styles.title}>
          {title} {meta !== undefined && <span className={styles.meta}>{meta}</span>}
        </h2>
        {actions}
      </header>
      {children && <div className={styles.body}>{children}</div>}
      {bleed && <div className={styles.bleed}>{bleed}</div>}
    </section>
  );
}
