// "Send Us a Message" form (Contact): mails the enquiry to the company inbox.
import { EMAIL_RE, FAIL_MESSAGE, json, line, sendMail, text } from '../lib/mail.mjs';

export const config = { path: '/api/contact' };

export default async (req) => {
  if (req.method !== 'POST') return json(405, { error: 'Method not allowed' });

  let data;
  try {
    data = await req.json();
  } catch {
    return json(400, { error: 'Could not read the form. Please try again.' });
  }

  // Hidden "website" field: people never fill it, spam bots do. Pretend success.
  if (line(data.website)) return json(200, { ok: true, message: 'Thank you!' });

  const name = line(data.name, 100);
  const email = line(data.email, 150);
  const phone = line(data.phone, 30);
  const company = line(data.company, 150);
  const subject = line(data.subject, 150);
  const message = text(data.message, 5000);

  if (!name || !phone || !subject || !message) return json(400, { error: 'Please fill in all the required fields.' });
  if (!EMAIL_RE.test(email)) return json(400, { error: 'Please enter a valid email address.' });

  try {
    await sendMail({
      subject: `Website Enquiry - ${subject} - ${name}`,
      replyTo: { name, address: email },
      body:
        `New message from the website contact form (adixi.co.in)\n\n` +
        `Name:    ${name}\n` +
        `Email:   ${email}\n` +
        `Phone:   ${phone}\n` +
        `Company: ${company || '-'}\n` +
        `Subject: ${subject}\n\n` +
        `Message:\n${message}\n\n` +
        `Reply to this mail to answer them.\n`,
    });
  } catch (err) {
    console.error('contact: mail failed', err);
    return json(502, { error: FAIL_MESSAGE });
  }
  return json(200, { ok: true, message: 'Thank you! Your message has been sent. We will get back to you soon.' });
};
