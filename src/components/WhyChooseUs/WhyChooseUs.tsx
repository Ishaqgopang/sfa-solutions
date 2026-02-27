import styles from './WhyChooseUs.module.css';

const pillars = [
  {
    id: 'speed',
    icon: (
      <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    title: '24-Hour Claim Submission',
    description:
      'We submit clean claims the same or next business day — minimizing reimbursement lag so your cash flow stays strong.',
  },
  {
    id: 'accuracy',
    icon: (
      <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    title: 'CPC-Certified Coders',
    description:
      'Every encounter is coded by AAPC-certified professionals who stay current with annual ICD-10, CPT, and payer guideline updates.',
  },
  {
    id: 'transparency',
    icon: (
      <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    ),
    title: 'Real-Time Dashboards',
    description:
      'Monthly KPI reports and on-demand dashboards give you full visibility into collection rates, denial trends, and AR performance.',
  },
];

export default function WhyChooseUs() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <h2 className={styles.heading}>Why Practices Choose SFA Solutions</h2>
        <p className={styles.subheading}>
          We combine certified expertise, proven processes, and transparent reporting to
          maximize your revenue while reducing administrative burden.
        </p>
      </div>
      <div className={styles.pillars}>
        {pillars.map((pillar) => (
          <div key={pillar.id} className={styles.pillar}>
            <div className={styles.iconWrap}>{pillar.icon}</div>
            <h3 className={styles.pillarTitle}>{pillar.title}</h3>
            <p className={styles.pillarDesc}>{pillar.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
