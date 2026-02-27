'use client';

import { useState } from 'react';
import { FAQItem, FAQCategory, faqCategoryLabels } from '@/data/faq';
import styles from './FAQAccordion.module.css';

interface FAQAccordionProps {
  items: FAQItem[];
  groupByCategory?: boolean;
}

function AccordionItem({ item, isOpen, onToggle }: { item: FAQItem; isOpen: boolean; onToggle: () => void }) {
  const buttonId = `faq-btn-${item.id}`;
  const panelId = `faq-panel-${item.id}`;

  return (
    <div className={styles.item}>
      <button
        id={buttonId}
        className={styles.trigger}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
      >
        <span className={styles.question}>{item.question}</span>
        <span className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`} aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </button>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`${styles.panel} ${isOpen ? styles.panelOpen : ''}`}
        hidden={!isOpen}
      >
        <p className={styles.answer}>{item.answer}</p>
      </div>
    </div>
  );
}

export default function FAQAccordion({ items, groupByCategory = false }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  function toggle(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  if (!groupByCategory) {
    return (
      <div className={styles.accordion}>
        {items.map((item) => (
          <AccordionItem
            key={item.id}
            item={item}
            isOpen={openId === item.id}
            onToggle={() => toggle(item.id)}
          />
        ))}
      </div>
    );
  }

  // Group by category preserving insertion order
  const categories = Array.from(new Set(items.map((i) => i.category))) as FAQCategory[];

  return (
    <div className={styles.grouped}>
      {categories.map((cat) => {
        const catItems = items.filter((i) => i.category === cat).sort((a, b) => a.order - b.order);
        return (
          <div key={cat} className={styles.categoryGroup}>
            <h3 className={styles.categoryHeading}>{faqCategoryLabels[cat]}</h3>
            <div className={styles.accordion}>
              {catItems.map((item) => (
                <AccordionItem
                  key={item.id}
                  item={item}
                  isOpen={openId === item.id}
                  onToggle={() => toggle(item.id)}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
