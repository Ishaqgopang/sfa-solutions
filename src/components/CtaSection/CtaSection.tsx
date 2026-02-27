import Button from '@/components/Button/Button';
import styles from './CtaSection.module.css';

interface CtaSectionProps {
  headline: string;
  subtext?: string;
  cta: { label: string; href: string };
  backgroundVariant?: 'navy' | 'gradient';
}

export default function CtaSection({
  headline,
  subtext,
  cta,
  backgroundVariant = 'navy',
}: CtaSectionProps) {
  return (
    <section
      className={`${styles.section} ${backgroundVariant === 'gradient' ? styles.gradient : styles.navy}`}
      aria-label="Call to action"
    >
      <div className={styles.content}>
        <h2 className={styles.headline}>{headline}</h2>
        {subtext && <p className={styles.subtext}>{subtext}</p>}
        <Button label={cta.label} href={cta.href} variant="accent" size="lg" />
      </div>
    </section>
  );
}
