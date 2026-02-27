import styles from './TrustBar.module.css';

const trustItems = [
  { id: 'hipaa', label: 'HIPAA Compliant', type: 'badge' as const },
  { id: 'aapc', label: 'AAPC Certified Coders', type: 'badge' as const },
  { id: 'mgma', label: 'MGMA Member', type: 'badge' as const },
  { id: 'medicare', label: 'Medicare & Medicaid', type: 'badge' as const },
  { id: 'ehr', label: '20+ EHR Integrations', type: 'badge' as const },
];

export default function TrustBar() {
  return (
    <div className={styles.trustBar} aria-label="Certifications and partnerships">
      <div className={styles.inner}>
        <p className={styles.label}>Trusted by healthcare practices nationwide</p>
        <ul className={styles.itemList} role="list">
          {trustItems.map((item) => (
            <li key={item.id} className={styles.item}>
              <span className={styles.dot} aria-hidden="true" />
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
