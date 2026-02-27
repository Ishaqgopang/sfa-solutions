import { ServiceCard as ServiceCardType } from '@/data/services';
import ServiceCard from '@/components/ServiceCard/ServiceCard';
import Button from '@/components/Button/Button';
import styles from './ServicesGrid.module.css';

interface ServicesGridProps {
  services: ServiceCardType[];
  variant?: 'preview' | 'full';
  showViewAll?: boolean;
}

export default function ServicesGrid({
  services,
  variant = 'preview',
  showViewAll = true,
}: ServicesGridProps) {
  const displayedServices = variant === 'preview' ? services.slice(0, 4) : services;

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <h2 className={styles.heading}>
          {variant === 'preview' ? 'Our Core Services' : 'All Medical Billing Services'}
        </h2>
        <p className={styles.subheading}>
          {variant === 'preview'
            ? 'End-to-end revenue cycle solutions tailored to your practice.'
            : 'Comprehensive billing and revenue cycle management for every specialty.'}
        </p>
      </div>
      <div className={`${styles.grid} ${variant === 'full' ? styles.fullGrid : ''}`}>
        {displayedServices.map((service) => (
          <ServiceCard key={service.id} service={service} variant={variant} />
        ))}
      </div>
      {variant === 'preview' && showViewAll && (
        <div className={styles.viewAll}>
          <Button label="View All Services" href="/services" variant="outline" />
        </div>
      )}
    </div>
  );
}
