import Button from '@/components/Button/Button';
import styles from './PageHero.module.css';

interface PageHeroProps {
  headline: string;
  subheadline?: string;
  cta?: { label: string; href: string; variant?: 'primary' | 'outline' };
  backgroundVariant?: 'gradient' | 'navy' | 'light';
}

export default function PageHero({
  headline,
  subheadline,
  cta,
  backgroundVariant = 'gradient',
}: PageHeroProps) {
  return (
    <section
      className={`${styles.hero} ${styles[backgroundVariant]}`}
      aria-label="Page header"
    >
      <div className={styles.content}>
        <h1 className={styles.headline}>{headline}</h1>
        {subheadline && <p className={styles.subheadline}>{subheadline}</p>}
        {cta && (
          <Button
            label={cta.label}
            href={cta.href}
            variant={cta.variant ?? 'accent'}
            size="lg"
          />
        )}
      </div>
    </section>
  );
}
