'use client';

import { useEffect, useRef, useState } from 'react';
import { StatItem } from '@/data/stats';
import styles from './StatsStrip.module.css';

interface StatsStripProps {
  stats: StatItem[];
  backgroundVariant?: 'light' | 'navy';
}

function useAnimatedCounter(target: number, suffix: string, started: boolean) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!started) return;

    // Respect reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target);
      return;
    }

    const duration = 1800;
    const startTime = performance.now();

    function animate(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
  }, [started, target]);

  return value;
}

function StatCounter({ stat, started }: { stat: StatItem; started: boolean }) {
  const value = useAnimatedCounter(stat.value, stat.suffix, started);

  const displayValue =
    stat.value >= 1000
      ? (value / 1000).toFixed(value >= stat.value ? 0 : 1) + 'k'
      : value.toString();

  return (
    <div className={styles.stat}>
      <p className={styles.statValue} aria-label={`${stat.prefix ?? ''}${stat.value}${stat.suffix} ${stat.label}`}>
        <span aria-hidden="true">
          {stat.prefix ?? ''}{displayValue}{stat.suffix}
        </span>
      </p>
      <p className={styles.statLabel}>{stat.label}</p>
    </div>
  );
}

export default function StatsStrip({ stats, backgroundVariant = 'light' }: StatsStripProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${styles.strip} ${backgroundVariant === 'navy' ? styles.navy : styles.light}`}
    >
      <div className={styles.inner}>
        {stats.map((stat) => (
          <StatCounter key={stat.id} stat={stat} started={started} />
        ))}
      </div>
    </div>
  );
}
