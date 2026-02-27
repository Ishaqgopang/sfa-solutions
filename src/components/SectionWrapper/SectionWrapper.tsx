import { ReactNode } from 'react';
import styles from './SectionWrapper.module.css';

type BackgroundVariant = 'white' | 'light' | 'navy';
type PaddingVariant = 'normal' | 'compact' | 'none';
type MaxWidth = 'content' | 'text' | 'full';

interface SectionWrapperProps {
  children: ReactNode;
  id?: string;
  className?: string;
  backgroundVariant?: BackgroundVariant;
  paddingVariant?: PaddingVariant;
  maxWidth?: MaxWidth;
}

export default function SectionWrapper({
  children,
  id,
  className = '',
  backgroundVariant = 'white',
  paddingVariant = 'normal',
  maxWidth = 'content',
}: SectionWrapperProps) {
  const classes = [
    styles.section,
    styles[backgroundVariant],
    styles[`padding-${paddingVariant}`],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const innerClasses = [styles.inner, styles[`max-${maxWidth}`]].join(' ');

  return (
    <section id={id} className={classes}>
      <div className={innerClasses}>{children}</div>
    </section>
  );
}
