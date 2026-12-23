import styles from './BrandMark.module.css';

/** RepoPilot logo: a line of text beside a gutter, with an editor's insertion caret. Decorative. */
export function BrandMark({ size = 26 }: { size?: number }) {
  return (
    <svg
      className={styles.mark}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="24" height="24" rx="2" className={styles.bg} />
      <g fill="none" strokeWidth="2">
        <path d="M7 0v24" strokeWidth="1.2" className={styles.gutter} />
        <path d="M10.5 6h10" className={styles.line} />
        <path d="m11 19 4.5-9 4.5 9" strokeWidth="2.4" className={styles.caret} />
      </g>
    </svg>
  );
}
