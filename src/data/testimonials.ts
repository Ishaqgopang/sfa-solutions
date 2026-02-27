export interface Testimonial {
  id: string;
  quote: string;
  authorName: string;
  practiceName: string;
  specialty: string;
  starRating: 1 | 2 | 3 | 4 | 5;
  beforeMetric?: string;
  afterMetric?: string;
  avatarInitials: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 'testimonial-001',
    quote:
      'SFA Solutions transformed our billing process within 60 days. Our denial rate dropped from 18% to under 4%, and our days in AR went from 52 down to 28. The team is responsive, knowledgeable, and genuinely invested in our success.',
    authorName: 'Dr. Patricia Wells',
    practiceName: 'Greenway Family Medicine',
    specialty: 'Primary Care',
    starRating: 5,
    beforeMetric: 'Days AR: 52',
    afterMetric: 'Days AR: 28',
    avatarInitials: 'PW',
  },
  {
    id: 'testimonial-002',
    quote:
      'We struggled with orthopedic coding complexity and were leaving significant revenue on the table. SFA\'s CPC-certified coders identified modifier and documentation gaps that increased our reimbursement by 22% in the first quarter alone.',
    authorName: 'Office Manager, R. Torres',
    practiceName: 'Summit Orthopedic Group',
    specialty: 'Orthopedics',
    starRating: 5,
    beforeMetric: 'Monthly Revenue +22%',
    afterMetric: 'Clean Claim Rate: 98%',
    avatarInitials: 'RT',
  },
  {
    id: 'testimonial-003',
    quote:
      'Switching to SFA was one of the best business decisions we\'ve made. Their credentialing team got us enrolled with 12 payers in under three weeks, and their monthly reports give me full visibility into our revenue cycle without me having to dig through spreadsheets.',
    authorName: 'Dr. Kevin Park',
    practiceName: 'Harmony Behavioral Health',
    specialty: 'Behavioral Health',
    starRating: 5,
    avatarInitials: 'KP',
  },
];
