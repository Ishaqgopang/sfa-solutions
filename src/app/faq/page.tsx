import { Metadata } from 'next';
import PageHero from '@/components/PageHero/PageHero';
import SectionWrapper from '@/components/SectionWrapper/SectionWrapper';
import FAQAccordion from '@/components/FAQAccordion/FAQAccordion';
import CtaSection from '@/components/CtaSection/CtaSection';
import { faqItems } from '@/data/faq';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'FAQ — Medical Billing Questions | SFA Solutions',
  description:
    'Answers to common questions about medical billing services, HIPAA compliance, pricing, turnaround times, EHR integrations, and getting started with SFA Solutions.',
  openGraph: {
    title: 'FAQ — Medical Billing Questions | SFA Solutions',
    description:
      'Find answers about our billing process, security practices, pricing, and onboarding timeline.',
    url: `${siteConfig.baseUrl}/faq`,
    images: [{ url: `${siteConfig.baseUrl}/images/og/faq.png`, width: 1200, height: 630 }],
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqItems.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

export default function FAQPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <PageHero
        headline="Frequently Asked Questions"
        subheadline="Everything you need to know about working with SFA Solutions."
        backgroundVariant="gradient"
      />

      <SectionWrapper maxWidth="text">
        <FAQAccordion items={faqItems} groupByCategory={true} />
      </SectionWrapper>

      <CtaSection
        headline="Still Have Questions?"
        subtext="Our billing specialists are ready to help. Reach out and we'll get back to you within 1 business day."
        cta={{ label: 'Contact Us', href: '/contact' }}
        backgroundVariant="navy"
      />
    </>
  );
}
