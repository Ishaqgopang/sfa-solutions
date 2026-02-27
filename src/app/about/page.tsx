import { Metadata } from 'next';
import PageHero from '@/components/PageHero/PageHero';
import SectionWrapper from '@/components/SectionWrapper/SectionWrapper';
import StatsStrip from '@/components/StatsStrip/StatsStrip';
import CtaSection from '@/components/CtaSection/CtaSection';
import { teamMembers } from '@/data/team';
import { stats } from '@/data/stats';
import { siteConfig } from '@/lib/config';
import styles from './about.module.css';

export const metadata: Metadata = {
  title: 'About Us | SFA Solutions — Medical Billing Specialists',
  description:
    'Learn about SFA Solutions — our mission, team, and commitment to HIPAA-compliant medical billing that helps healthcare practices maximize revenue and reduce administrative burden.',
  openGraph: {
    title: 'About SFA Solutions | Medical Billing Specialists',
    description:
      'Meet the team behind SFA Solutions and discover why 150+ healthcare practices trust us for revenue cycle management.',
    url: `${siteConfig.baseUrl}/about`,
    images: [{ url: `${siteConfig.baseUrl}/images/og/about.png`, width: 1200, height: 630 }],
  },
};

const coreValues = [
  {
    id: 'accuracy',
    title: 'Accuracy',
    description: 'CPC-certified coders with clean claim rates above 97%.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
      </svg>
    ),
  },
  {
    id: 'integrity',
    title: 'Integrity',
    description: 'Transparent reporting and honest billing — no hidden fees.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
      </svg>
    ),
  },
  {
    id: 'compliance',
    title: 'Compliance',
    description: 'HIPAA-compliant operations with annual audits and BAAs for every client.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
      </svg>
    ),
  },
  {
    id: 'partnership',
    title: 'Partnership',
    description: 'A dedicated account manager for every client — always reachable.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
      </svg>
    ),
  },
];

const certifications = [
  {
    id: 'hipaa',
    badge: 'HIPAA',
    title: 'HIPAA Compliant',
    description:
      'We operate as a Business Associate (BA) and sign a BAA with every client. All PHI is encrypted in transit and at rest.',
  },
  {
    id: 'aapc',
    badge: 'AAPC',
    title: 'AAPC Certified Coders',
    description:
      'Our coding team holds active AAPC Certified Professional Coder (CPC) credentials, ensuring coding accuracy across all specialties.',
  },
  {
    id: 'mgma',
    badge: 'MGMA',
    title: 'MGMA Member',
    description:
      'SFA Solutions is a member of the Medical Group Management Association, keeping us aligned with industry best practices.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        headline="Empowering Healthcare Providers Through Billing Excellence"
        subheadline="We handle the billing complexity so you can focus on patient care."
        backgroundVariant="gradient"
      />

      {/* Mission */}
      <SectionWrapper>
        <div className={styles.missionWrapper}>
          <div className={styles.missionText}>
            <h2 className={styles.sectionHeading}>Our Mission</h2>
            <p className={styles.missionPara}>
              SFA Solutions was founded to level the playing field for independent healthcare
              practices. Large health systems can afford full billing departments — we give smaller
              practices the same expertise, technology, and results at a fraction of the cost.
            </p>
            <p className={styles.missionPara}>
              Our team of certified billing specialists, coders, and revenue cycle analysts works as
              an extension of your practice — transparent, accountable, and fully invested in your
              financial health.
            </p>
          </div>
          <div className={styles.valuesGrid} aria-label="Core values">
            {coreValues.map((v) => (
              <div key={v.id} className={styles.valueCard}>
                <div className={styles.valueIcon}>{v.icon}</div>
                <h3 className={styles.valueTitle}>{v.title}</h3>
                <p className={styles.valueDesc}>{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Team */}
      <SectionWrapper backgroundVariant="light">
        <div className={styles.teamWrapper}>
          <h2 className={styles.sectionHeading}>Meet the Team</h2>
          <p className={styles.sectionSubheading}>
            Experienced professionals dedicated to your practice&apos;s revenue cycle success.
          </p>
          <div className={styles.teamGrid}>
            {teamMembers.map((member) => (
              <div key={member.id} className={styles.teamCard}>
                <div className={styles.avatar} aria-label={member.imageAlt}>
                  {member.initials}
                </div>
                <h3 className={styles.memberName}>{member.name}</h3>
                <p className={styles.memberTitle}>{member.title}</p>
                <p className={styles.memberBio}>{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      <StatsStrip stats={stats} backgroundVariant="navy" />

      {/* Certifications */}
      <SectionWrapper>
        <div className={styles.certsWrapper}>
          <h2 className={styles.sectionHeading}>Certifications &amp; Memberships</h2>
          <div className={styles.certsGrid}>
            {certifications.map((cert) => (
              <div key={cert.id} className={styles.certCard}>
                <div className={styles.certBadge}>{cert.badge}</div>
                <h3 className={styles.certTitle}>{cert.title}</h3>
                <p className={styles.certDesc}>{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      <CtaSection
        headline="Partner With a Billing Team That Cares"
        subtext="Let us show you how much revenue you could be leaving on the table."
        cta={{ label: 'Get In Touch', href: '/contact' }}
        backgroundVariant="gradient"
      />
    </>
  );
}
