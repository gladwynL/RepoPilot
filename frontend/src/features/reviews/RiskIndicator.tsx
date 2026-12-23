import type { ReviewFinding, RiskLevel } from '../../types/api.ts';
import {
  NOT_ASSESSED_DESCRIPTION,
  RISK_DESCRIPTION,
  SEVERITY_LABEL,
  SEVERITY_ORDER,
} from './labels.ts';
import styles from './RiskIndicator.module.css';
import { LevelGlyph } from './LevelGlyph.tsx';

const SCALE = [...SEVERITY_ORDER].reverse(); // low to critical

/** Four-step scale filled up to `level`. Decorative: the level is always written next to it. */
function RiskScale({ level }: { level: RiskLevel | null }) {
  const reached = level ? SCALE.indexOf(level) : -1;
  return (
    <span className={styles.scale} aria-hidden="true">
      {SCALE.map((step, index) => (
        <span key={step} className={index <= reached ? styles.filled : undefined} />
      ))}
    </span>
  );
}

interface RiskIndicatorProps {
  level: RiskLevel | null;
  findings: ReviewFinding[];
}

/** The verdict: "AI-assessed risk" in words and on a scale, with findings counted by severity. */
export function RiskIndicator({ level, findings }: RiskIndicatorProps) {
  const label = level ? `${SEVERITY_LABEL[level]} risk` : 'Not assessed';
  return (
    <div className={`${styles.risk} ${styles[level ?? 'none']}`}>
      <p className={styles.caption}>AI-assessed risk</p>
      <p className={styles.label}>{label}</p>
      <RiskScale level={level} />
      <p className={styles.description}>
        {level ? RISK_DESCRIPTION[level] : NOT_ASSESSED_DESCRIPTION}
      </p>
      {findings.length > 0 && (
        <ul className={styles.tally} aria-label="Number of findings at each level">
          {SCALE.map((severity) => {
            const count = findings.filter((f) => f.severity === severity).length;
            return (
              <li key={severity} className={count > 0 ? styles[severity] : styles.zero}>
                <span className={styles.tallyCount}>{count}</span>{' '}
                <span className={styles.tallyLabel}>
                  <LevelGlyph level={severity} />
                  {SEVERITY_LABEL[severity]}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/** Compact risk label for tables and lists. */
export function RiskLabel({ level }: { level: RiskLevel | null }) {
  return (
    <span className={`${styles.inline} ${styles[level ?? 'none']}`}>
      <RiskScale level={level} />
      <span>{level ? SEVERITY_LABEL[level] : 'Not assessed'}</span>
    </span>
  );
}
