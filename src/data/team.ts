export interface TeamMember {
  id: string;
  name: string;
  title: string;
  bio: string;
  imagePath: string;
  imageAlt: string;
  linkedin?: string;
  initials: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: 'member-001',
    name: 'Sarah Farhan',
    title: 'Founder & Chief Executive Officer',
    bio: 'Sarah founded SFA Solutions with a mission to help independent practices compete by giving them the same billing expertise available to large health systems. She brings 15+ years of revenue cycle leadership across primary care, specialty groups, and hospital outpatient settings.',
    imagePath: '/images/team/sarah-farhan.webp',
    imageAlt: 'Photo of Sarah Farhan, Founder and CEO of SFA Solutions',
    initials: 'SF',
  },
  {
    id: 'member-002',
    name: 'Ahmed Rahman, CPC',
    title: 'Director of Billing Operations',
    bio: 'Ahmed is an AAPC Certified Professional Coder with 12 years of experience in multi-specialty coding and denial management. He leads our team of billing specialists and maintains our clean claim rate above 97%.',
    imagePath: '/images/team/ahmed-rahman.webp',
    imageAlt: 'Photo of Ahmed Rahman, Director of Billing Operations',
    initials: 'AR',
  },
  {
    id: 'member-003',
    name: 'Maria Gonzalez',
    title: 'Head of Credentialing & Enrollment',
    bio: 'Maria manages provider credentialing and payer enrollment for over 200 providers. Her expertise in CAQH, Medicare, and Medicaid enrollment keeps our clients revenue-generating from day one without credentialing delays.',
    imagePath: '/images/team/maria-gonzalez.webp',
    imageAlt: 'Photo of Maria Gonzalez, Head of Credentialing and Enrollment',
    initials: 'MG',
  },
  {
    id: 'member-004',
    name: 'David Chen',
    title: 'Director of Technology & Analytics',
    bio: 'David built our reporting infrastructure and oversees EHR integrations across 20+ platforms. He designed the real-time dashboards that give our clients full visibility into their revenue cycle performance.',
    imagePath: '/images/team/david-chen.webp',
    imageAlt: 'Photo of David Chen, Director of Technology and Analytics',
    initials: 'DC',
  },
];
