import { Metadata } from 'next';
import PageHero from '@/components/PageHero/PageHero';
import SectionWrapper from '@/components/SectionWrapper/SectionWrapper';
import ServicesGrid from '@/components/ServicesGrid/ServicesGrid';
import StatsStrip from '@/components/StatsStrip/StatsStrip';
import CtaSection from '@/components/CtaSection/CtaSection';
import { services } from '@/data/services';
import { stats } from '@/data/stats';
import { siteConfig } from '@/lib/config';
import styles from './services.module.css';

export const metadata: Metadata = {
  title: 'Medical Billing Services | SFA Solutions',
  description:
    'Comprehensive medical billing services: claims submission, denial management, RCM, CPT/ICD-10 coding, credentialing, AR follow-up, financial reporting, and patient billing.',
  openGraph: {
    title: 'Medical Billing Services | SFA Solutions',
    description:
      'End-to-end billing and revenue cycle solutions tailored to every specialty — from primary care to surgical practices.',
    url: `${siteConfig.baseUrl}/services`,
    images: [{ url: `${siteConfig.baseUrl}/images/og/services.png`, width: 1200, height: 630 }],
  },
};

const processSteps = [
  {
    step: '01',
    title: 'Onboarding',
    description: 'We gather your practice details, EHR access, and payer contracts in under 48 hours.',
  },
  {
    step: '02',
    title: 'Coding',
    description: 'CPC-certified coders assign accurate CPT and ICD-10 codes to every encounter.',
  },
  {
    step: '03',
    title: 'Submission',
    description: 'Claims are scrubbed for errors and submitted electronically within 24 hours.',
  },
  {
    step: '04',
    title: 'Reporting',
    description: 'You receive real-time dashboards and monthly performance reports.',
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        headline="Comprehensive Medical Billing Services"
        subheadline="End-to-end revenue cycle management tailored to your practice."
        backgroundVariant="gradient"
      />

      <SectionWrapper>
        <ServicesGrid services={services} variant="full" showViewAll={false} />
      </SectionWrapper>

      <SectionWrapper backgroundVariant="light">
        <div className={styles.processWrapper}>
          <h2 className={styles.processHeading}>How We Work</h2>
          <p className={styles.processSubheading}>
            Our streamlined process gets you billing faster and collecting more.
          </p>
          <ol className={styles.steps} aria-label="Our process steps">
            {processSteps.map((item) => (
              <li key={item.step} className={styles.step}>
                <span className={styles.stepNumber} aria-hidden="true">{item.step}</span>
                <h3 className={styles.stepTitle}>{item.title}</h3>
                <p className={styles.stepDesc}>{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </SectionWrapper>

      <StatsStrip stats={stats} backgroundVariant="light" />

      <CtaSection
        headline="Book a Free Billing Audit"
        subtext="Find out exactly where your practice is leaving money on the table — at no cost."
        cta={{ label: 'Get Started', href: '/contact' }}
        backgroundVariant="navy"
      />
    </>
  );
}
