import { Metadata } from 'next';
import PageHero from '@/components/PageHero/PageHero';
import ContactForm from '@/components/ContactForm/ContactForm';
import CtaSection from '@/components/CtaSection/CtaSection';
import { siteConfig } from '@/lib/config';
import styles from './contact.module.css';

export const metadata: Metadata = {
  title: 'Contact Us | SFA Solutions',
  description:
    'Get in touch with SFA Solutions. We respond within 1 business day to discuss your medical billing needs and provide a free practice assessment.',
  openGraph: {
    title: 'Contact Us | SFA Solutions',
    description: 'Reach out to our team of medical billing specialists. Free consultation available.',
    url: `${siteConfig.baseUrl}/contact`,
    images: [{ url: `${siteConfig.baseUrl}/images/og/contact.png`, width: 1200, height: 630 }],
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        headline="Let's Talk About Your Practice"
        subheadline="We respond within 1 business day. No obligation, no pressure."
        backgroundVariant="gradient"
      />

      <section className={styles.contactSection} aria-label="Contact information and form">
        <div className={styles.container}>
          <div className={styles.formCol}>
            <h2 className={styles.sectionHeading}>Send Us a Message</h2>
            <ContactForm />
          </div>

          <aside className={styles.detailsCol} aria-label="Contact details">
            <h2 className={styles.sectionHeading}>Contact Information</h2>

            <ul className={styles.detailsList}>
              <li className={styles.detailItem}>
                <span className={styles.detailIcon} aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                  </svg>
                </span>
                <div>
                  <p className={styles.detailLabel}>Phone</p>
                  <a href={`tel:${siteConfig.contactPhone.replace(/\D/g, '')}`} className={styles.detailValue}>
                    {siteConfig.contactPhone}
                  </a>
                </div>
              </li>

              <li className={styles.detailItem}>
                <span className={styles.detailIcon} aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                  </svg>
                </span>
                <div>
                  <p className={styles.detailLabel}>Email</p>
                  <a href={`mailto:${siteConfig.contactEmail}`} className={styles.detailValue}>
                    {siteConfig.contactEmail}
                  </a>
                </div>
              </li>

              <li className={styles.detailItem}>
                <span className={styles.detailIcon} aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                  </svg>
                </span>
                <div>
                  <p className={styles.detailLabel}>Address</p>
                  <p className={styles.detailValue}>{siteConfig.address}</p>
                </div>
              </li>

              <li className={styles.detailItem}>
                <span className={styles.detailIcon} aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                  </svg>
                </span>
                <div>
                  <p className={styles.detailLabel}>Business Hours</p>
                  <p className={styles.detailValue}>{siteConfig.businessHours}</p>
                </div>
              </li>
            </ul>

            <div className={styles.responseNote}>
              <p>
                <strong>Average response time:</strong> Less than 4 hours during business hours.
                After hours? We&apos;ll reply first thing next business day.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <CtaSection
        headline="Prefer to Browse Our Services First?"
        cta={{ label: 'View All Services', href: '/services' }}
        backgroundVariant="gradient"
      />
    </>
  );
}
