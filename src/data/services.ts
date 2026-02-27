export interface ServiceCard {
  id: string;
  icon: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  bullets: string[];
  specialties: string[];
  ctaLabel: string;
  ctaHref: string;
}

export const services: ServiceCard[] = [
  {
    id: 'claims-submission',
    icon: 'DocumentCheckIcon',
    title: 'Medical Claims Submission',
    shortDescription:
      'Electronic and paper claim filing to primary and secondary payers on the same or next business day, maximizing first-pass acceptance rates.',
    longDescription:
      'Our certified billing specialists submit clean claims electronically to all major commercial and government payers, including Medicare and Medicaid. We verify patient eligibility and benefits before submission, reducing denials at the source.',
    bullets: [
      'Same-day or next-business-day claim submission',
      'Eligibility verification prior to every claim',
      'Electronic and paper claim support (CMS-1500, UB-04)',
      'Primary and secondary payer coordination',
      'Real-time claim status tracking',
    ],
    specialties: ['Primary Care', 'Urgent Care', 'Cardiology', 'Orthopedics', 'Radiology'],
    ctaLabel: 'Talk to a billing specialist',
    ctaHref: '/contact',
  },
  {
    id: 'denial-management',
    icon: 'ShieldExclamationIcon',
    title: 'Claim Denial Management & Appeals',
    shortDescription:
      'Systematic root-cause analysis and appeals process for denied claims, recovering revenue that would otherwise be written off.',
    longDescription:
      'We analyze every denied claim, identify the root cause—whether coding errors, eligibility issues, or payer-specific requirements—and file timely appeals. Our average denial overturn rate is above 80%.',
    bullets: [
      'Root-cause analysis for every denial',
      'Timely appeals filed within payer deadlines',
      'Payer-specific denial pattern tracking',
      'Peer-to-peer review coordination',
      'Monthly denial trend reporting',
    ],
    specialties: ['All Specialties', 'Behavioral Health', 'Physical Therapy', 'Dermatology'],
    ctaLabel: 'Reduce your denials',
    ctaHref: '/contact',
  },
  {
    id: 'revenue-cycle-management',
    icon: 'ArrowPathIcon',
    title: 'End-to-End Revenue Cycle Management',
    shortDescription:
      'Complete RCM lifecycle management from patient registration and eligibility through payment posting and accounts receivable reporting.',
    longDescription:
      'Our end-to-end RCM service covers every step of your revenue cycle: patient demographics entry, insurance verification, charge capture, coding, claim submission, payment posting, and AR follow-up—all in one integrated workflow.',
    bullets: [
      'Patient registration and demographics management',
      'Insurance eligibility and benefits verification',
      'Charge capture and review',
      'Claim submission and payment posting',
      'Comprehensive AR management and reporting',
    ],
    specialties: ['Multi-Specialty Groups', 'Hospitals', 'Clinics', 'Telehealth Providers'],
    ctaLabel: 'Optimize your revenue cycle',
    ctaHref: '/contact',
  },
  {
    id: 'medical-coding',
    icon: 'CodeBracketIcon',
    title: 'CPT / ICD-10 / HCPCS Medical Coding',
    shortDescription:
      'Certified Professional Coders (CPC) assign accurate diagnosis and procedure codes to ensure maximum reimbursement and compliance.',
    longDescription:
      'Our AAPC-certified coders apply the latest ICD-10-CM, CPT, and HCPCS Level II codes to every encounter. We stay current with annual code updates and payer-specific coding guidelines to minimize denials and audit risk.',
    bullets: [
      'AAPC Certified Professional Coders (CPC) on staff',
      'ICD-10-CM, CPT, and HCPCS Level II coding',
      'Annual code update training and compliance',
      'Charge entry and coding audits',
      'Modifier application and documentation review',
    ],
    specialties: ['Surgery', 'Radiology', 'Pathology', 'Anesthesia', 'E&M Services'],
    ctaLabel: 'Improve coding accuracy',
    ctaHref: '/contact',
  },
  {
    id: 'credentialing',
    icon: 'IdentificationIcon',
    title: 'Payer Credentialing & Enrollment',
    shortDescription:
      'Provider enrollment with commercial and government payers, including re-credentialing cycle management to prevent reimbursement gaps.',
    longDescription:
      'We manage the entire credentialing and re-credentialing lifecycle for physicians, mid-level providers, and group practices. Our team handles CAQH profile maintenance, payer applications, and enrollment follow-up to minimize time-to-payment.',
    bullets: [
      'New provider and group payer enrollment',
      'CAQH profile creation and maintenance',
      'Medicare and Medicaid enrollment',
      'Re-credentialing cycle tracking and management',
      'Provider roster updates and terminations',
    ],
    specialties: ['New Practices', 'Expanding Groups', 'Telehealth Providers', 'Locum Tenens'],
    ctaLabel: 'Streamline credentialing',
    ctaHref: '/contact',
  },
  {
    id: 'ar-follow-up',
    icon: 'ClockIcon',
    title: 'Accounts Receivable (AR) Follow-Up',
    shortDescription:
      'Systematic aging-bucket follow-up on outstanding claims to reduce days in AR below industry average and maximize collections.',
    longDescription:
      'Our AR specialists work all aging buckets—30, 60, 90, and 120+ days—making proactive outreach to payers to resolve outstanding balances. We target a days-in-AR below 35 for most specialties.',
    bullets: [
      'All payer and patient AR aging bucket management',
      'Proactive payer follow-up calls and portal inquiries',
      'Secondary billing and crossover claim management',
      'Write-off analysis and bad debt reporting',
      'Monthly AR aging reports by payer and provider',
    ],
    specialties: ['All Specialties', 'High-Volume Practices', 'Multi-Location Groups'],
    ctaLabel: 'Reduce your AR days',
    ctaHref: '/contact',
  },
  {
    id: 'reporting-analytics',
    icon: 'ChartBarIcon',
    title: 'Financial Reporting & Analytics',
    shortDescription:
      'Real-time KPI dashboards covering collection rate, denial rate, days-in-AR, payer mix, and procedure-level performance data.',
    longDescription:
      'We deliver monthly financial performance reports and on-demand dashboards that give you full visibility into your revenue cycle. Track collection rates, denial trends, payer-specific performance, and provider productivity—all in one place.',
    bullets: [
      'Monthly executive financial summary reports',
      'Collection rate, denial rate, and days-in-AR KPIs',
      'Payer mix and payer-performance comparison',
      'Procedure-level revenue and denial analysis',
      'Provider productivity and RVU reporting',
    ],
    specialties: ['All Specialties', 'Practice Managers', 'CFOs', 'Group Administrators'],
    ctaLabel: 'Get reporting insights',
    ctaHref: '/contact',
  },
  {
    id: 'patient-billing',
    icon: 'UserGroupIcon',
    title: 'Patient Billing & Statements',
    shortDescription:
      'Professional patient statement generation, payment plan setup, and courteous customer service for patient balance inquiries.',
    longDescription:
      'We handle all patient-facing billing communications: generating clear, easy-to-understand statements, managing payment plans, and fielding balance inquiries. Our goal is to maximize patient collections while preserving the patient-provider relationship.',
    bullets: [
      'Patient statement generation and mailing',
      'Payment plan setup and management',
      'Patient balance inquiry handling',
      'Online payment portal setup assistance',
      'Collections escalation workflow management',
    ],
    specialties: ['Primary Care', 'Behavioral Health', 'Physical Therapy', 'Pediatrics'],
    ctaLabel: 'Improve patient collections',
    ctaHref: '/contact',
  },
];
