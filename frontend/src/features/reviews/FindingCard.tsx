import { RichText } from '../../components/RichText.tsx';
import type { ReviewFinding } from '../../types/api.ts';
import { formatConfidence, formatFileReference, formatLineRange } from '../../utils/format.ts';
import { CATEGORY_LABEL, SEVERITY_LABEL } from './labels.ts';
import { LevelGlyph } from './LevelGlyph.tsx';
import styles from './FindingCard.module.css';

export const CONFIDENCE_HELP =
  "The model's own confidence in this finding. It is not a calibrated probability or a guarantee.";

/** One finding, laid out as a marked-up passage: line numbers, the problem, the suggested fix. */
export function FindingCard({ finding }: { finding: ReviewFinding }) {
  const lines = formatLineRange(finding.line_start, finding.line_end);
  const confidence = formatConfidence(finding.confidence);

  return (
    <article className={styles.finding}>
      <div className={styles.gutter}>
        <span className={`${styles.severity} ${styles[finding.severity]}`}>
          <LevelGlyph level={finding.severity} />
          {SEVERITY_LABEL[finding.severity]}
        </span>
        {/* The full file:line reference is in the text; this repeats it where the eye scans. */}
        {finding.file && lines && (
          <span className={styles.lines} aria-hidden="true">
            {lines}
          </span>
        )}
      </div>

      <div className={styles.problem}>
        <h3 className={styles.title}>{finding.title}</h3>
        <p className={styles.location}>
          {finding.file ? (
            <code className={styles.path}>
              {formatFileReference(finding.file, finding.line_start, finding.line_end)}
            </code>
          ) : (
            'Applies to the pull request as a whole'
          )}
        </p>
        <p className={styles.description}>
          <RichText text={finding.description} />
        </p>
        <div className={styles.meta}>
          <span>{CATEGORY_LABEL[finding.category]}</span>
          <span className={styles.confidence} title={CONFIDENCE_HELP}>
            <span className={styles.meter} aria-hidden="true">
              <span style={{ width: confidence }} />
            </span>
            <span>{confidence} confidence</span>
          </span>
        </div>
      </div>

      <div className={styles.fix}>
        <p className={styles.fixLabel}>
          <svg
            className={styles.caret}
            width="12"
            height="12"
            viewBox="0 0 12 12"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M1.5 10.5 6 2l4.5 8.5" />
          </svg>
          Suggested fix
        </p>
        <p>
          <RichText text={finding.suggestion} />
        </p>
      </div>
    </article>
  );
}
