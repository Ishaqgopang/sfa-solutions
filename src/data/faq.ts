export type FAQCategory =
  | 'general'
  | 'billing-process'
  | 'pricing'
  | 'security'
  | 'getting-started';

export interface FAQItem {
  id: string;
  category: FAQCategory;
  question: string;
  answer: string;
  order: number;
}

export const faqItems: FAQItem[] = [
  // General
  {
    id: 'faq-001',
    category: 'general',
    question: 'What types of healthcare providers do you work with?',
    answer:
      'We serve a broad range of healthcare providers including primary care physicians, specialists, multi-specialty groups, urgent care centers, behavioral health practices, physical therapy clinics, dermatology, cardiology, orthopedics, and telehealth providers. If you bill insurance, we can help.',
    order: 1,
  },
  {
    id: 'faq-002',
    category: 'general',
    question: 'What is your average collection rate?',
    answer:
      'Our average net collection rate is 98.7% of collectible charges across all specialties. This reflects consistent eligibility verification before claim submission, clean claim rates above 97%, and systematic AR follow-up on every outstanding balance.',
    order: 2,
  },
  {
    id: 'faq-003',
    category: 'general',
    question: 'Do you work with all insurance payers?',
    answer:
      'Yes. We bill all commercial payers (UnitedHealthcare, Aetna, Blue Cross Blue Shield, Cigna, Humana, etc.), Medicare, Medicaid, and workers\' compensation. We also handle secondary payer coordination and crossover claims.',
    order: 3,
  },
  // Billing Process
  {
    id: 'faq-004',
    category: 'billing-process',
    question: 'How quickly do you submit claims after receiving encounter data?',
    answer:
      'We submit clean claims electronically the same day or the next business day after receiving complete encounter information from your practice. Rush submission is available for time-sensitive situations.',
    order: 1,
  },
  {
    id: 'faq-005',
    category: 'billing-process',
    question: 'How do you handle denied claims?',
    answer:
      'Every denial is reviewed within 48 hours of receipt. Our team identifies the root cause—eligibility issue, coding discrepancy, authorization requirement, or payer-specific rule—and files a corrected claim or formal appeal before the payer deadline. We track appeal outcomes and report monthly denial trends so we can prevent recurrence.',
    order: 2,
  },
  {
    id: 'faq-006',
    category: 'billing-process',
    question: 'What EHR and practice management systems do you integrate with?',
    answer:
      'We work with most major EHR and PMS platforms including Epic, Athenahealth, Kareo, AdvancedMD, DrChrono, Practice Fusion, eClinicalWorks, Modernizing Medicine, and more. We can typically adapt to your existing workflow without requiring you to change systems.',
    order: 3,
  },
  // Pricing
  {
    id: 'faq-007',
    category: 'pricing',
    question: 'How do you charge for your services?',
    answer:
      'Our standard model is a percentage of collected revenue—typically 4% to 7% depending on specialty, volume, and service scope. This aligns our incentives with yours: we only earn when you collect. Flat-fee arrangements are available for high-volume practices. Contact us for a custom quote.',
    order: 1,
  },
  {
    id: 'faq-008',
    category: 'pricing',
    question: 'Are there setup or onboarding fees?',
    answer:
      'We do not charge setup fees for most practice sizes. For practices requiring significant data migration, custom integrations, or accelerated onboarding, a one-time setup fee may apply. This will be clearly stated in your service agreement before you sign.',
    order: 2,
  },
  // Security
  {
    id: 'faq-009',
    category: 'security',
    question: 'Are you HIPAA compliant?',
    answer:
      'Yes. SFA Solutions operates as a Business Associate (BA) under HIPAA. We sign a Business Associate Agreement (BAA) with every client practice. All staff complete annual HIPAA training, and all data is transmitted and stored using AES-256 encryption. We maintain written security policies and a documented breach response plan.',
    order: 1,
  },
  {
    id: 'faq-010',
    category: 'security',
    question: 'How is patient data protected?',
    answer:
      'All Protected Health Information (PHI) is encrypted in transit (TLS 1.2+) and at rest (AES-256). We use role-based access controls so staff can only access data necessary for their function. Systems are monitored 24/7 for unauthorized access. We conduct annual security risk assessments per the HIPAA Security Rule.',
    order: 2,
  },
  // Getting Started
  {
    id: 'faq-011',
    category: 'getting-started',
    question: 'How long does onboarding take?',
    answer:
      'Most practices are fully onboarded and submitting claims through SFA Solutions within 5 to 10 business days. The timeline depends on payer credentialing status, EHR access setup, and data migration complexity. We assign a dedicated onboarding coordinator to guide you through each step.',
    order: 1,
  },
  {
    id: 'faq-012',
    category: 'getting-started',
    question: 'What information do I need to get started?',
    answer:
      'To begin onboarding we typically need: provider NPI numbers and taxonomy codes, current payer contracts and IDs, EHR/PMS login credentials or a data export, and a signed Business Associate Agreement. Our onboarding team will provide a complete checklist at kickoff.',
    order: 2,
  },
];

export const faqCategoryLabels: Record<FAQCategory, string> = {
  general: 'General Questions',
  'billing-process': 'Billing Process',
  pricing: 'Pricing & Fees',
  security: 'HIPAA & Security',
  'getting-started': 'Getting Started',
};
