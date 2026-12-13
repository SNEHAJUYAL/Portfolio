// Contact form delivery — messages are emailed straight to Sneha, no mail app needed.
// • VITE_WEB3FORMS_KEY set → Web3Forms (key is designed to be public).
// • otherwise → FormSubmit (keyless; one-time "Activate" email on the first message).
// If delivery fails the form offers a mailto: link instead.
import { MAX } from './mailto';
import { profile } from '../data/profile';

export const FORM_KEY = (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined)?.trim() || '';
export const BOOKING_URL = (import.meta.env.VITE_BOOKING_URL as string | undefined)?.trim() || '';

export interface ContactForm {
  name: string;
  email: string;
  company: string;
  message: string;
  botcheck: boolean; // honeypot — real people never tick the hidden box
}

export const PROVIDER: 'web3forms' | 'formsubmit' = FORM_KEY ? 'web3forms' : 'formsubmit';

type Result = { ok: true } | { ok: false; error: string; needsActivation?: boolean };

export const sendMessage = async (f: ContactForm): Promise<Result> => {
  const name = f.name.trim().slice(0, MAX.name);
  const company = f.company.trim().slice(0, MAX.company);
  const email = f.email.trim();
  const message = f.message.trim().slice(0, MAX.message);
  const subject = `Portfolio: message from ${name}${company ? ` (${company})` : ''}`;
  try {
    const res =
      PROVIDER === 'web3forms'
        ? await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ access_key: FORM_KEY, subject, from_name: 'Sneha Juyal — Portfolio', name, email, replyto: email, company: company || '—', message, botcheck: f.botcheck }),
          })
        : await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ name, email, company: company || '—', message, _subject: subject, _replyto: email, _template: 'table', _captcha: 'false', _honey: f.botcheck ? 'bot' : '' }),
          });
    const data = (await res.json().catch(() => ({}))) as { success?: boolean | string; message?: string };
    const ok = res.ok && (data.success === true || data.success === 'true');
    if (ok) return { ok: true };
    const msg = data.message || `HTTP ${res.status}`;
    return { ok: false, error: msg, needsActivation: /activat/i.test(msg) };
  } catch {
    return { ok: false, error: 'network' };
  }
};
