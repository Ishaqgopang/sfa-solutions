import { Testimonial } from '@/data/testimonials';
import styles from './TestimonialsSection.module.css';

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
  headline?: string;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div
      className={styles.stars}
      aria-label={`${rating} out of 5 stars`}
      role="img"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < rating ? styles.starFilled : styles.starEmpty} aria-hidden="true">
          ★
        </span>
      ))}
    </div>
  );
}

export default function TestimonialsSection({
  testimonials,
  headline = 'What Our Clients Say',
}: TestimonialsSectionProps) {
  return (
    <div className={styles.wrapper}>
      <h2 className={styles.heading}>{headline}</h2>
      <div className={styles.grid}>
        {testimonials.map((t) => (
          <figure key={t.id} className={styles.card}>
            <StarRating rating={t.starRating} />
            <blockquote className={styles.quote}>
              <p>&ldquo;{t.quote}&rdquo;</p>
            </blockquote>
            <figcaption className={styles.author}>
              <div className={styles.avatar} aria-hidden="true">
                {t.avatarInitials}
              </div>
              <div>
                <p className={styles.authorName}>{t.authorName}</p>
                <p className={styles.authorMeta}>
                  {t.practiceName} &mdash; {t.specialty}
                </p>
              </div>
            </figcaption>
            {(t.beforeMetric || t.afterMetric) && (
              <div className={styles.metrics}>
                {t.beforeMetric && (
                  <span className={styles.metric}>{t.beforeMetric}</span>
                )}
                {t.afterMetric && (
                  <span className={`${styles.metric} ${styles.metricAfter}`}>
                    {t.afterMetric}
                  </span>
                )}
              </div>
            )}
          </figure>
        ))}
      </div>
    </div>
  );
}
