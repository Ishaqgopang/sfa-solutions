import CareersForm from '@/components/CareersForm/CareersForm';
import styles from './CareersSection.module.css';

const culturePoints = [
  'Remote-friendly — work from anywhere in the US',
  'Mission-driven work in healthcare billing',
  'AAPC Continuing Education Unit (CEU) support',
  'Competitive compensation and benefits',
];

export default function CareersSection() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.cultureCol}>
        <h2 className={styles.heading}>Join Our Team</h2>
        <p className={styles.intro}>
          We&apos;re a growing team of billing specialists, coders, and operations professionals
          passionate about improving healthcare revenue cycles. If you&apos;re detail-oriented and
          motivated to make an impact, we&apos;d love to hear from you.
        </p>
        <ul className={styles.points} aria-label="Why work with us">
          {culturePoints.map((point) => (
            <li key={point} className={styles.point}>
              <span className={styles.check} aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
              </span>
              {point}
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.formCol}>
        <CareersForm />
      </div>
    </div>
  );
}
