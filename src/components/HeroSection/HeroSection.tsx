'use client';

import Image from 'next/image';
import Button from '@/components/Button/Button';
import styles from './HeroSection.module.css';

interface HeroSectionProps {
  headline: string;
  subheadline: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  imageSrc?: string;
  imageAlt?: string;
}

export default function HeroSection({
  headline,
  subheadline,
  primaryCta,
  secondaryCta,
  imageSrc,
  imageAlt,
}: HeroSectionProps) {
  return (
    <section className={styles.hero} aria-label="Hero section">
      {imageSrc && (
        <div className={styles.imageOverlay}>
          <Image
            src={imageSrc}
            alt={imageAlt ?? ''}
            fill
            style={{ objectFit: 'cover' }}
            priority
            unoptimized
          />
        </div>
      )}
      <div className={styles.content}>
        <h1 className={styles.headline}>{headline}</h1>
        <p className={styles.subheadline}>{subheadline}</p>
        <div className={styles.ctaRow}>
          <Button label={primaryCta.label} href={primaryCta.href} size="lg" variant="accent" />
          <Button
            label={secondaryCta.label}
            href={secondaryCta.href}
            size="lg"
            variant="outline"
            className={styles.secondaryBtn}
          />
        </div>
      </div>
    </section>
  );
}
