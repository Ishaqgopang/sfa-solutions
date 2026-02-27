import { Metadata } from 'next';
import HeroSection from '@/components/HeroSection/HeroSection';
import TrustBar from '@/components/TrustBar/TrustBar';
import SectionWrapper from '@/components/SectionWrapper/SectionWrapper';
import ServicesGrid from '@/components/ServicesGrid/ServicesGrid';
import WhyChooseUs from '@/components/WhyChooseUs/WhyChooseUs';
import StatsStrip from '@/components/StatsStrip/StatsStrip';
import TestimonialsSection from '@/components/TestimonialsSection/TestimonialsSection';
import CtaSection from '@/components/CtaSection/CtaSection';
import CareersSection from '@/components/CareersSection/CareersSection';
import { services } from '@/data/services';
import { testimonials } from '@/data/testimonials';
import { stats } from '@/data/stats';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'SFA Solutions — Medical Billing Services | Maximize Revenue',
  description:
    'SFA Solutions offers end-to-end medical billing services including claims submission, denial management, RCM, CPT/ICD-10 coding, and AR follow-up for healthcare practices.',
  openGraph: {
    title: 'SFA Solutions — Medical Billing Services | Maximize Revenue',
    description:
      'End-to-end revenue cycle management that helps healthcare practices maximize collections and reduce claim denials.',
    url: siteConfig.baseUrl,
    images: [{ url: `${siteConfig.baseUrl}/images/og/home.png`, width: 1200, height: 630 }],
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection
        headline="Maximize Revenue. Reduce Denials. Stay Compliant."
        subheadline="SFA Solutions handles end-to-end medical billing so your practice focuses on patient care."
        primaryCta={{ label: 'Get a Free Consultation', href: '/contact' }}
        secondaryCta={{ label: 'View Our Services', href: '/services' }}
      />

      <TrustBar />

      <SectionWrapper id="services">
        <ServicesGrid services={services} variant="preview" showViewAll={true} />
      </SectionWrapper>

      <SectionWrapper backgroundVariant="light">
        <WhyChooseUs />
      </SectionWrapper>

      <StatsStrip stats={stats} backgroundVariant="navy" />

      <SectionWrapper>
        <TestimonialsSection testimonials={testimonials} />
      </SectionWrapper>

      <CtaSection
        headline="Ready to Improve Your Revenue Cycle?"
        subtext="Join 150+ healthcare practices that trust SFA Solutions for reliable, accurate medical billing."
        cta={{ label: 'Contact Us Today', href: '/contact' }}
        backgroundVariant="gradient"
      />

      <SectionWrapper id="careers" backgroundVariant="light">
        <CareersSection />
      </SectionWrapper>
    </>
  );
}
