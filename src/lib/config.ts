export interface SiteConfig {
  siteName: string;
  tagline: string;
  baseUrl: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
  businessHours: string;
  socialLinks: {
    linkedin?: string;
    facebook?: string;
    twitter?: string;
  };
  formKeys: {
    web3formsKey: string;
    getformEndpoint: string;
  };
}

export const siteConfig: SiteConfig = {
  siteName: 'SFA Solutions',
  tagline: 'Maximize Revenue. Reduce Denials. Stay Compliant.',
  baseUrl: process.env.NEXT_PUBLIC_BASE_URL ?? 'https://yourusername.github.io/sfa-solutions',
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? 'info@sfasolutions.com',
  contactPhone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? '+1 (800) 000-0000',
  address: '123 Medical Plaza, Suite 400, City, State 00000',
  businessHours: 'Monday–Friday, 9 AM – 6 PM EST',
  socialLinks: {
    linkedin: 'https://linkedin.com/company/sfa-solutions',
  },
  formKeys: {
    web3formsKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? '',
    getformEndpoint: process.env.NEXT_PUBLIC_GETFORM_ENDPOINT ?? '',
  },
};
