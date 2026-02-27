import { Metadata } from 'next';
import PageHero from '@/components/PageHero/PageHero';
import SectionWrapper from '@/components/SectionWrapper/SectionWrapper';
import { siteConfig } from '@/lib/config';
import styles from './privacy-policy.module.css';

export const metadata: Metadata = {
  title: 'Privacy Policy | SFA Solutions',
  description:
    'Privacy policy for SFA Solutions. Learn how we collect, use, and protect your personal data in compliance with GDPR and HIPAA regulations.',
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        headline="Privacy Policy"
        subheadline="How we collect, use, and protect your information."
        backgroundVariant="navy"
      />

      <SectionWrapper maxWidth="text">
        <article className={styles.policy} aria-label="Privacy policy content">
          <p className={styles.lastUpdated}>Last Updated: February 28, 2026</p>

          <section className={styles.section}>
            <h2>1. Data Controller</h2>
            <p>
              SFA Solutions (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) is the data controller
              for personal data submitted through this website. You can reach us at:{' '}
              <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.
            </p>
          </section>

          <section className={styles.section}>
            <h2>2. What Data We Collect</h2>
            <p>We collect the following categories of personal data through this website:</p>
            <ul>
              <li>
                <strong>Contact form submissions</strong>: Name, email address, phone number, practice
                name, medical specialty, and message content.
              </li>
              <li>
                <strong>Career applications</strong>: Name, email address, phone number, position
                applied for, cover note, and CV/resume file (PDF, DOC, or DOCX format).
              </li>
            </ul>
            <p>
              We do not collect Protected Health Information (PHI) through this website. PHI is handled
              only under separate Business Associate Agreements (BAAs) with client practices.
            </p>
          </section>

          <section className={styles.section}>
            <h2>3. Third-Party Data Processors</h2>
            <p>
              Your submitted data is processed by the following third-party services on our behalf:
            </p>
            <ul>
              <li>
                <strong>Web3Forms</strong> — Processes contact form submissions and delivers them to
                our team via email. Web3Forms stores form submissions temporarily for delivery purposes.
                See their privacy policy at{' '}
                <a href="https://web3forms.com/privacy" target="_blank" rel="noopener noreferrer">
                  web3forms.com/privacy
                </a>
                .
              </li>
              <li>
                <strong>Getform.io</strong> — Receives and stores career application submissions,
                including uploaded CV files. See their privacy policy at{' '}
                <a href="https://getform.io/privacy" target="_blank" rel="noopener noreferrer">
                  getform.io/privacy
                </a>
                .
              </li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>4. How We Use Your Data</h2>
            <ul>
              <li>
                <strong>Contact inquiries</strong>: To respond to your message, assess your billing
                service needs, and schedule consultations.
              </li>
              <li>
                <strong>Career applications</strong>: To review your qualifications and contact you
                regarding employment opportunities.
              </li>
            </ul>
            <p>We do not sell, rent, or share your personal data with any third parties for marketing.</p>
          </section>

          <section className={styles.section}>
            <h2>5. Data Retention</h2>
            <ul>
              <li>
                <strong>Contact form data</strong>: Retained for up to 12 months from the date of
                submission, unless an ongoing business relationship is established.
              </li>
              <li>
                <strong>Career applications and CV files</strong>: Retained for 6 months from the date
                of submission. After this period, files are permanently deleted from Getform.io storage.
              </li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>6. Your Rights</h2>
            <p>
              Depending on your jurisdiction, you may have the following rights regarding your personal data:
            </p>
            <ul>
              <li>
                <strong>Right of access</strong>: Request a copy of the personal data we hold about you.
              </li>
              <li>
                <strong>Right to erasure</strong>: Request deletion of your personal data.
              </li>
              <li>
                <strong>Right to rectification</strong>: Request correction of inaccurate data.
              </li>
              <li>
                <strong>Right to object</strong>: Object to processing of your data.
              </li>
            </ul>
            <p>
              To exercise any of these rights, please email:{' '}
              <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>. We will
              respond within 30 days.
            </p>
          </section>

          <section className={styles.section}>
            <h2>7. Cookies and Tracking</h2>
            <p>
              This website does not use tracking cookies, analytics scripts, or advertising pixels.
              We do not use Google Analytics or any third-party analytics service.
            </p>
          </section>

          <section className={styles.section}>
            <h2>8. Security</h2>
            <p>
              All data submitted through this website is transmitted over HTTPS (TLS encryption).
              We take reasonable technical and organizational measures to protect your personal data
              against unauthorized access, loss, or disclosure.
            </p>
          </section>

          <section className={styles.section}>
            <h2>9. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. When we do, we will update the
              &ldquo;Last Updated&rdquo; date above. Continued use of this website after changes are
              posted constitutes acceptance of the updated policy.
            </p>
          </section>

          <section className={styles.section}>
            <h2>10. Contact</h2>
            <p>
              Questions about this Privacy Policy? Contact us at:{' '}
              <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>
            </p>
            <address className={styles.address}>
              SFA Solutions<br />
              {siteConfig.address}
            </address>
          </section>
        </article>
      </SectionWrapper>
    </>
  );
}
