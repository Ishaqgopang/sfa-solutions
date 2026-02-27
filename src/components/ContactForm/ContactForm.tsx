'use client';

import { useState, FormEvent } from 'react';
import { siteConfig } from '@/lib/config';
import styles from './ContactForm.module.css';

type Status = 'idle' | 'sending' | 'success' | 'error';

const specialties = [
  'Primary Care / Family Medicine',
  'Internal Medicine',
  'Pediatrics',
  'Cardiology',
  'Orthopedics',
  'Mental Health / Behavioral Health',
  'Radiology / Imaging',
  'Other',
];

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');

    const form = e.currentTarget;
    const data = {
      access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? '',
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      phone: (form.elements.namedItem('phone') as HTMLInputElement).value,
      practiceName: (form.elements.namedItem('practiceName') as HTMLInputElement).value,
      specialty: (form.elements.namedItem('specialty') as HTMLSelectElement).value,
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value,
      botcheck: (form.elements.namedItem('botcheck') as HTMLInputElement).value,
    };

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();

      if (json.success) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit}
      noValidate={false}
      aria-label="Contact inquiry form"
    >
      {/* Honeypot — must stay empty */}
      <input type="checkbox" name="botcheck" className={styles.botcheck} aria-hidden="true" tabIndex={-1} />

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="cf-name" className={styles.label}>
            Full Name <span className={styles.required} aria-label="required">*</span>
          </label>
          <input
            id="cf-name"
            name="name"
            type="text"
            required
            minLength={2}
            className={styles.input}
            placeholder="Dr. Jane Smith"
            autoComplete="name"
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="cf-email" className={styles.label}>
            Email Address <span className={styles.required} aria-label="required">*</span>
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            required
            className={styles.input}
            placeholder="jane@yourpractice.com"
            autoComplete="email"
          />
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="cf-phone" className={styles.label}>Phone Number</label>
          <input
            id="cf-phone"
            name="phone"
            type="tel"
            className={styles.input}
            placeholder="(555) 000-0000"
            autoComplete="tel"
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="cf-practice" className={styles.label}>Practice Name</label>
          <input
            id="cf-practice"
            name="practiceName"
            type="text"
            className={styles.input}
            placeholder="Sunrise Family Clinic"
            autoComplete="organization"
          />
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="cf-specialty" className={styles.label}>Medical Specialty</label>
        <select id="cf-specialty" name="specialty" className={styles.select}>
          <option value="">Select your specialty (optional)</option>
          {specialties.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="cf-message" className={styles.label}>
          Message <span className={styles.required} aria-label="required">*</span>
        </label>
        <textarea
          id="cf-message"
          name="message"
          required
          minLength={10}
          rows={5}
          className={styles.textarea}
          placeholder="Tell us about your practice and billing challenges..."
        />
      </div>

      {status === 'success' && (
        <p className={styles.successMsg} role="status">
          Thank you! We&apos;ll be in touch within 1 business day.
        </p>
      )}

      {status === 'error' && (
        <p className={styles.errorMsg} role="alert">
          Something went wrong. Please try again or email us at{' '}
          <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className={styles.submitBtn}
        aria-busy={status === 'sending'}
      >
        {status === 'sending' ? 'Sending…' : 'Send Message'}
      </button>
    </form>
  );
}
