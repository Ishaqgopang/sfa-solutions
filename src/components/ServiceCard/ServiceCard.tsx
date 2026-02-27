import { ServiceCard as ServiceCardType } from '@/data/services';
import Button from '@/components/Button/Button';
import styles from './ServiceCard.module.css';

interface ServiceCardProps {
  service: ServiceCardType;
  variant?: 'preview' | 'full';
}

export default function ServiceCard({ service, variant = 'preview' }: ServiceCardProps) {
  return (
    <article className={`${styles.card} ${variant === 'full' ? styles.full : ''}`} id={service.id}>
      <div className={styles.iconWrap} aria-hidden="true">
        <svg
          className={styles.icon}
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </div>
      <h3 className={styles.title}>{service.title}</h3>
      <p className={styles.description}>
        {variant === 'preview' ? service.shortDescription : service.longDescription}
      </p>

      {variant === 'full' && service.bullets.length > 0 && (
        <ul className={styles.bullets} role="list">
          {service.bullets.map((bullet, i) => (
            <li key={i} className={styles.bullet}>
              <span className={styles.checkIcon} aria-hidden="true">✓</span>
              {bullet}
            </li>
          ))}
        </ul>
      )}

      {variant === 'full' && (
        <div className={styles.cta}>
          <Button
            label={service.ctaLabel}
            href={service.ctaHref}
            variant="secondary"
            size="sm"
          />
        </div>
      )}
    </article>
  );
}
