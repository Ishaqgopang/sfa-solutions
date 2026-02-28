import { Resend } from 'resend';

// Instantiated lazily so a missing key at build-time doesn't throw.
// At runtime the key will be set via env vars.
let _resend: Resend | null = null;

export function getResend(): Resend {
  if (!_resend) {
    _resend = new Resend(process.env.RESEND_API_KEY ?? 'no-key-set');
  }
  return _resend;
}

export const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? 'admin@sfasolutions.com';
export const FROM_EMAIL = 'SFA Solutions <noreply@sfasolutions.com>';
