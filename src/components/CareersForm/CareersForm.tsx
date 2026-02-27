'use client';

import { useState, FormEvent, useRef } from 'react';
import { siteConfig } from '@/lib/config';
import styles from './CareersForm.module.css';

type Status = 'idle' | 'sending' | 'success' | 'error';

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

export default function CareersForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [fileName, setFileName] = useState<string>('');
  const [fileError, setFileError] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleFileChange() {
    const file = fileInputRef.current?.files?.[0];
    if (!file) {
      setFileName('');
      setFileError('');
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setFileError('File exceeds 10 MB limit. Please upload a smaller file.');
      setFileName('');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }
    setFileError('');
    setFileName(file.name);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const file = fileInputRef.current?.files?.[0];
    if (file && file.size > MAX_FILE_SIZE) {
      setFileError('File exceeds 10 MB limit. Please upload a smaller file.');
      return;
    }

    setStatus('sending');

    const form = e.currentTarget;
    const formData = new FormData(form);

    const endpoint = process.env.NEXT_PUBLIC_GETFORM_ENDPOINT ?? '';

    try {
      const res = await fetch(`https://getform.io/f/${endpoint}`, {
        method: 'POST',
        body: formData,
        // Do NOT set Content-Type — browser sets multipart/form-data boundary
      });

      if (res.ok) {
        setStatus('success');
        form.reset();
        setFileName('');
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
      encType="multipart/form-data"
      aria-label="Career application form"
    >
      {/* Honeypot — must remain empty */}
      <input type="text" name="_gotcha" className={styles.gotcha} aria-hidden="true" tabIndex={-1} />

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="careers-name" className={styles.label}>
            Full Name <span className={styles.required} aria-label="required">*</span>
          </label>
          <input
            id="careers-name"
            name="name"
            type="text"
            required
            className={styles.input}
            placeholder="Your full name"
            autoComplete="name"
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="careers-email" className={styles.label}>
            Email Address <span className={styles.required} aria-label="required">*</span>
          </label>
          <input
            id="careers-email"
            name="email"
            type="email"
            required
            className={styles.input}
            placeholder="you@example.com"
            autoComplete="email"
          />
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="careers-phone" className={styles.label}>Phone Number</label>
          <input
            id="careers-phone"
            name="phone"
            type="tel"
            className={styles.input}
            placeholder="(555) 000-0000"
            autoComplete="tel"
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="careers-position" className={styles.label}>
            Position Applying For <span className={styles.required} aria-label="required">*</span>
          </label>
          <input
            id="careers-position"
            name="position"
            type="text"
            required
            className={styles.input}
            placeholder="e.g. Medical Billing Specialist"
          />
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="careers-note" className={styles.label}>
          Cover Note <span className={styles.optional}>(optional, max 500 chars)</span>
        </label>
        <textarea
          id="careers-note"
          name="coverNote"
          rows={4}
          maxLength={500}
          className={styles.textarea}
          placeholder="Briefly describe your experience and why you'd like to join our team..."
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="careers-cv" className={styles.label}>
          CV / Resume <span className={styles.required} aria-label="required">*</span>
        </label>
        <div className={styles.fileWrapper}>
          <label htmlFor="careers-cv" className={styles.fileLabel} aria-hidden="false">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="m18.375 12.739-7.693 7.693a4.5 4.5 0 0 1-6.364-6.364l10.94-10.94A3 3 0 1 1 19.5 7.372L8.552 18.32m.009-.01-.01.01m5.699-9.941-7.81 7.81a1.5 1.5 0 0 0 2.112 2.13" />
            </svg>
            {fileName ? fileName : 'Choose file (.pdf, .doc, .docx)'}
          </label>
          <input
            ref={fileInputRef}
            id="careers-cv"
            name="cv"
            type="file"
            accept=".pdf,.doc,.docx"
            required
            className={styles.fileInput}
            onChange={handleFileChange}
            aria-describedby={fileError ? 'file-error' : undefined}
          />
        </div>
        {fileError && (
          <p id="file-error" className={styles.fileError} role="alert">{fileError}</p>
        )}
        <p className={styles.fileHint}>Accepted formats: PDF, DOC, DOCX — Max 10 MB</p>
      </div>

      {status === 'success' && (
        <p className={styles.successMsg} role="status">
          Application submitted! We review all CVs and will be in touch if there&apos;s a match.
        </p>
      )}

      {status === 'error' && (
        <p className={styles.errorMsg} role="alert">
          Something went wrong. Please try again or email your CV to{' '}
          <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending' || !!fileError}
        className={styles.submitBtn}
        aria-busy={status === 'sending'}
      >
        {status === 'sending' ? 'Submitting…' : 'Submit Application'}
      </button>
    </form>
  );
}
