// Shared helpers for the website form functions: send through the company Zoho mailbox.
//
// Netlify environment variables (Site configuration > Environment variables):
//   ZOHO_EMAIL      mailbox that sends, e.g. info@adixi.co.in
//   ZOHO_PASSWORD   a Zoho App Password for that mailbox (2-step login is on)
//   FORM_TO         optional, where form mails go (default: ZOHO_EMAIL)
//   ZOHO_SMTP_HOST  optional (default smtppro.zoho.in, India data centre, organisation account)
import nodemailer from 'nodemailer';

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}

// One-line field: no line breaks (they go into subjects), trimmed, capped.
export function line(value, max = 200) {
  return String(value ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);
}

export function text(value, max = 5000) {
  return String(value ?? '').trim().slice(0, max);
}

// to: defaults to the company inbox (FORM_TO, else ZOHO_EMAIL); pass it to mail someone else.
export async function sendMail({ subject, body, replyTo, attachments, to, fromName = 'ADIXI Website' }) {
  const user = process.env.ZOHO_EMAIL;
  const pass = process.env.ZOHO_PASSWORD;
  if (!user || !pass) throw new Error('ZOHO_EMAIL / ZOHO_PASSWORD are not set in Netlify');
  const transporter = nodemailer.createTransport({
    host: process.env.ZOHO_SMTP_HOST || 'smtppro.zoho.in',
    port: 465,
    secure: true,
    auth: { user, pass },
  });
  await transporter.sendMail({
    from: { name: fromName, address: user },
    to: to || process.env.FORM_TO || user,
    replyTo,
    subject,
    text: body,
    attachments,
  });
}

export const FAIL_MESSAGE =
  'Sorry, we could not send your form right now. Please email us at info@adixi.co.in or call +91 93358 24291.';
