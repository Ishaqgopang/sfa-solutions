export interface StatItem {
  id: string;
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
  icon: string;
}

export const stats: StatItem[] = [
  {
    id: 'stat-claims',
    value: 500000,
    suffix: '+',
    label: 'Claims Submitted Annually',
    icon: 'DocumentCheckIcon',
  },
  {
    id: 'stat-collection-rate',
    value: 98,
    suffix: '.7%',
    label: 'Average Collection Rate',
    icon: 'CurrencyDollarIcon',
  },
  {
    id: 'stat-clients',
    value: 150,
    suffix: '+',
    label: 'Healthcare Practices Served',
    icon: 'BuildingOffice2Icon',
  },
  {
    id: 'stat-experience',
    value: 10,
    suffix: '+',
    label: 'Years of Experience',
    icon: 'StarIcon',
  },
];
