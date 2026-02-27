import Link from 'next/link';
import { siteConfig } from '@/lib/config';
import styles from './Footer.module.css';

const companyLinks = [
  { label: 'About Us', href: '/about' },
  { label: 'Our Team', href: '/about#team' },
  { label: 'Careers', href: '/#careers' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
];

const serviceLinks = [
  { label: 'Claims Submission', href: '/services#claims-submission' },
  { label: 'Denial Management', href: '/services#denial-management' },
  { label: 'Revenue Cycle Management', href: '/services#revenue-cycle-management' },
  { label: 'Medical Coding', href: '/services#medical-coding' },
  { label: 'Credentialing', href: '/services#credentialing' },
  { label: 'AR Follow-Up', href: '/services#ar-follow-up' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          {/* Brand column */}
          <div className={styles.brand}>
            <Link href="/" className={styles.logo}>
              {siteConfig.siteName}
            </Link>
            <p className={styles.tagline}>{siteConfig.tagline}</p>
            <div className={styles.hipaa}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className={styles.hipaaIcon}
              >
                <path
                  d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>HIPAA Compliant</span>
            </div>
          </div>

          {/* Company links */}
          <div className={styles.linkGroup}>
            <h3 className={styles.groupHeading}>Company</h3>
            <ul className={styles.linkList} role="list">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.footerLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services links */}
          <div className={styles.linkGroup}>
            <h3 className={styles.groupHeading}>Services</h3>
            <ul className={styles.linkList} role="list">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.footerLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div className={styles.linkGroup}>
            <h3 className={styles.groupHeading}>Contact</h3>
            <address className={styles.address}>
              <p>
                <a href={`tel:${siteConfig.contactPhone}`} className={styles.footerLink}>
                  {siteConfig.contactPhone}
                </a>
              </p>
              <p>
                <a href={`mailto:${siteConfig.contactEmail}`} className={styles.footerLink}>
                  {siteConfig.contactEmail}
                </a>
              </p>
              <p className={styles.addressText}>{siteConfig.address}</p>
              <p className={styles.hours}>{siteConfig.businessHours}</p>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            &copy; {currentYear} {siteConfig.siteName}. All rights reserved.
          </p>
          <div className={styles.bottomLinks}>
            <Link href="/privacy-policy" className={styles.bottomLink}>
              Privacy Policy
            </Link>
            {siteConfig.socialLinks.linkedin && (
              <a
                href={siteConfig.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.bottomLink}
                aria-label="SFA Solutions on LinkedIn"
              >
                LinkedIn
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
