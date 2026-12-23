import { Link } from 'react-router';
import { Badge } from '../../components/Badge.tsx';
import type { ReviewSummary } from '../../types/api.ts';
import { Icon } from '../../components/Icon.tsx';
import { formatDateTime, shortSha } from '../../utils/format.ts';
import { RiskLabel } from './RiskIndicator.tsx';
import { reviewPath } from './useStartReview.ts';
import styles from './ReviewHistoryTable.module.css';

interface ReviewHistoryTableProps {
  reviews: ReviewSummary[];
  caption: string;
}

/** Table whose commit column sits in the page gutter; rows restack on narrow screens. */
export function ReviewHistoryTable({ reviews, caption }: ReviewHistoryTableProps) {
  return (
    <table className={styles.table}>
      <caption className="visually-hidden">{caption}</caption>
      <thead>
        <tr>
          <th scope="col">Commit</th>
          <th scope="col">Pull request</th>
          <th scope="col">Risk</th>
          <th scope="col">Findings</th>
          <th scope="col">Model</th>
          <th scope="col">Reviewed</th>
          <th scope="col">Status</th>
        </tr>
      </thead>
      <tbody>
        {reviews.map((review) => (
          <tr key={review.id} className={review.is_current ? undefined : styles.superseded}>
            <td className={styles.shaCell}>
              <code className={styles.sha} title={review.head_sha}>
                {shortSha(review.head_sha)}
              </code>
            </td>
            <td className={styles.prCell}>
              <Link to={reviewPath(review.id)} className={styles.prLink}>
                <span className={styles.repo}>
                  {review.owner}/{review.repo}
                </span>{' '}
                <span className={styles.number}>#{review.pull_number}</span>
              </Link>
            </td>
            <td data-label="Risk">
              <RiskLabel level={review.risk_level} />
            </td>
            <td data-label="Findings" className={styles.count}>
              {review.finding_count}
            </td>
            <td data-label="Model">
              <code className={styles.model}>{review.model}</code>
            </td>
            <td data-label="Reviewed" className={styles.date}>
              <time dateTime={review.created_at}>{formatDateTime(review.created_at)}</time>
            </td>
            <td data-label="Status" className={styles.statusCell}>
              {review.is_current ? (
                <Badge icon={<Icon name="check" size={13} />}>Current</Badge>
              ) : (
                <Badge icon={<Icon name="history" size={13} />}>Superseded</Badge>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
