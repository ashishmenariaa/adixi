// "Submit Your Application" form (Careers): mails the application with the resume attached to the
// company inbox, then sends the applicant a confirmation with a reference number.
// Job IDs come from src/data/jobs.js (same list the website shows).
import { EMAIL_RE, json, line, sendMail } from '../lib/mail.mjs';
import { GENERAL_ID, findJob } from '../../src/data/jobs.js';

export const config = { path: '/api/apply' };

// Netlify accepts at most 6 MB per request, and the upload is base64-encoded on the way in.
const MAX_RESUME = 4 * 1024 * 1024;
const ALLOWED = ['pdf', 'doc', 'docx'];
const NAME_RE = /^[\p{L}\p{M} .'-]{2,60}$/u;   // letters only: the name goes into the reply mail

const ERRORS = {
  missing_fields: 'Please fill in all the required fields.',
  bad_name: 'Please enter your name using letters only.',
  bad_email: 'Please enter a valid email address.',
  bad_phone: 'Please enter a valid 10-digit mobile number.',
  no_resume: 'Please attach your resume.',
  big_resume: 'Resume must be smaller than 4 MB.',
  bad_type: 'Resume must be a PDF or Word file.',
  send_failed: 'Sorry, we could not send your application right now. Please try again later or email your resume to info@adixi.co.in.',
};
const fail = (status, code) => json(status, { code, error: ERRORS[code] });

// 98765 43210 / +91-9876543210 / 09876543210  ->  9876543210
function indianMobile(raw) {
  let d = String(raw || '').replace(/\D/g, '');
  if (d.length === 12 && d.startsWith('91')) d = d.slice(2);
  if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : null;
}

// AESPL-APP-261222-4821 (date + 4 random digits)
function referenceNumber() {
  const now = new Date(Date.now() + 5.5 * 3600 * 1000); // IST date
  const ymd = now.toISOString().slice(2, 10).replace(/-/g, '');
  return `AESPL-APP-${ymd}-${Math.floor(1000 + Math.random() * 9000)}`;
}

function applicantReply(name, positionText, ref) {
  return (
    `Dear ${name},\n\n` +
    `Thank you for applying for the post of ${positionText} at ADIXI Engineering Services Pvt. Ltd.\n\n` +
    `Your application reference number is: ${ref}\n\n` +
    `Our HR team will review your resume and contact you if your profile matches our requirement. ` +
    `There is no need to call; shortlisted candidates will be contacted by our team. ` +
    `Please keep this reference number for any follow-up by email.\n\n` +
    `-----\n\n` +
    `प्रिय ${name},\n\n` +
    `ADIXI Engineering Services Pvt. Ltd. में ${positionText} पद के लिए आवेदन करने के लिए धन्यवाद।\n\n` +
    `आपका रेफरेंस नंबर: ${ref}\n\n` +
    `हमारी HR टीम आपका रिज़्यूमे देखेगी और प्रोफ़ाइल मेल खाने पर आपसे संपर्क करेगी। ` +
    `कॉल करने की ज़रूरत नहीं है।\n\n` +
    `Regards,\nHR Department\nADIXI Engineering Services Pvt. Ltd.\n` +
    `Email: info@adixi.co.in | Web: https://adixi.co.in\n`
  );
}

export default async (req) => {
  if (req.method !== 'POST') return json(405, { error: 'Method not allowed' });

  let form;
  try {
    form = await req.formData();
  } catch {
    return fail(400, 'missing_fields');
  }

  // Hidden "website" field: people never fill it, spam bots do. Pretend success, send nothing.
  if (line(form.get('website'))) return json(200, { ok: true, ref: referenceNumber() });

  const name = line(form.get('name'), 60);
  const email = line(form.get('email'), 150);
  const phoneRaw = line(form.get('phone'), 30);
  const jobId = line(form.get('job_id'), 30);
  const qualification = line(form.get('qualification'), 150);
  const location = line(form.get('location'), 100);
  const experience = line(form.get('experience'), 100);
  const source = line(form.get('source'), 40).replace(/[^\w.-]/g, '');
  const resume = form.get('resume');

  if (!name || !phoneRaw || !jobId) return fail(400, 'missing_fields');
  if (!NAME_RE.test(name)) return fail(400, 'bad_name');
  if (!EMAIL_RE.test(email)) return fail(400, 'bad_email');
  const phone = indianMobile(phoneRaw);
  if (!phone) return fail(400, 'bad_phone');

  const job = findJob(jobId);
  if (!job && jobId !== GENERAL_ID) return fail(400, 'missing_fields');
  const positionText = job ? `${job.title} (${job.id})` : 'General Application';

  if (!resume || typeof resume === 'string' || !resume.size) return fail(400, 'no_resume');
  if (resume.size > MAX_RESUME) return fail(413, 'big_resume');
  const ext = (resume.name.split('.').pop() || '').toLowerCase();
  if (!ALLOWED.includes(ext)) return fail(400, 'bad_type');

  const ref = referenceNumber();
  const safeName = name.replace(/[^\p{L}\p{N} ._-]/gu, '').trim() || 'Applicant';
  try {
    await sendMail({
      subject: `Job Application - ${positionText} - ${name} - ${ref}`,
      replyTo: { name, address: email },
      body:
        `New job application from the website (adixi.co.in)\n\n` +
        `Reference:     ${ref}\n` +
        `Job ID:        ${job ? job.id : GENERAL_ID}\n` +
        `Position:      ${job ? job.title : 'General Application'}\n` +
        `Name:          ${name}\n` +
        `Mobile:        ${phone}\n` +
        `Email:         ${email}\n` +
        `Qualification: ${qualification || '-'}\n` +
        `Location:      ${location || '-'}\n` +
        `Experience:    ${experience || '-'}\n` +
        `Source:        ${source || 'website'}\n\n` +
        `Resume attached. Reply to this mail to answer the applicant.\n`,
      attachments: [
        { filename: `Resume - ${safeName} - ${job ? job.id : GENERAL_ID}.${ext}`, content: Buffer.from(await resume.arrayBuffer()) },
      ],
    });
  } catch (err) {
    console.error('apply: mail failed', err);
    return fail(502, 'send_failed');
  }

  // Confirmation to the applicant. Fixed text (only their checked name, the position and the reference),
  // so the form cannot be used to send arbitrary mail. A failure here does not fail the application.
  if (process.env.AUTO_REPLY !== 'off') {
    try {
      await sendMail({
        to: { name, address: email },
        fromName: 'ADIXI Engineering HR',
        subject: `Application received - ${positionText} - Ref ${ref}`,
        body: applicantReply(name, positionText, ref),
      });
    } catch (err) {
      console.error('apply: confirmation mail failed', err);
    }
  }

  return json(200, { ok: true, ref, message: 'Thank you! Your application has been submitted.' });
};
