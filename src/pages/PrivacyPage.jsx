import React from 'react';
import { usePageMeta } from '../lib/nav';

const UPDATED = '22 December 2026';

const SECTIONS = [
  {
    h: 'Who we are',
    p: [
      'This website (adixi.co.in) is run by ADIXI Engineering Services Pvt. Ltd. ("AESPL", "we", "us"), Kota Basti, Shakti Nagar, Sonbhadra, Uttar Pradesh – 231222, India.',
      'This policy explains what personal information we collect through this website, why we collect it, and how you can contact us about it.'
    ]
  },
  {
    h: 'Information we collect',
    list: [
      'Job application form: name, mobile number, email, the job you apply for, qualification, current location, experience and your resume file.',
      'Contact form: name, email, mobile number, company name, subject and your message.',
      'Basic technical data that any website server receives, such as IP address and browser type, kept by our hosting provider for security.'
    ],
    p: ['We only collect what you type into the forms yourself. We do not buy personal data from anyone.']
  },
  {
    h: 'Why we use it',
    list: [
      'To review your application, contact you about jobs and deploy you at a project site if selected.',
      'To reply to your enquiry or quotation request.',
      'To keep employment and statutory records if you join us (for example PF, ESI and payroll).'
    ]
  },
  {
    h: 'Who we share it with',
    list: [
      'We do not sell or rent your personal information.',
      'If you apply for a job at a client site, your profile may be shared with that client only for that job.',
      'Service providers that run the website and email for us: Netlify (website hosting) and Zoho (business email). The Contact page shows a Google Maps map, which is loaded from Google.',
      'Government authorities, only when required by law.'
    ]
  },
  {
    h: 'How long we keep it',
    p: [
      'Applications and resumes are kept for up to 2 years so we can contact you for future openings, then deleted. If you join us, your records are kept as long as the law requires. Enquiries are kept as long as needed to deal with them.'
    ]
  },
  {
    h: 'Cookies and browser storage',
    p: [
      'We do not use advertising or tracking cookies. The site only saves your choice of light/dark theme and the English/Hindi language on the Careers page in your own browser. You can clear these from your browser settings at any time.'
    ]
  },
  {
    h: 'Your rights',
    p: [
      'Under the Digital Personal Data Protection Act, 2023 you can ask us to show, correct or delete the personal information we hold about you, or withdraw your consent. Send your request to the email below and we will reply within 30 days.'
    ]
  },
  {
    h: 'Security',
    p: [
      'Forms are sent over a secure (HTTPS) connection and stored in our business email and company records, which only authorised staff can access.'
    ]
  },
  {
    h: 'Changes to this policy',
    p: ['If we change this policy, the new version will be posted on this page with a new date.']
  }
];

const H2 = { fontSize: 22, fontWeight: 700, color: '#111827', margin: '40px 0 12px' };
const P = { fontSize: 16, color: '#4b5563', lineHeight: 1.8, margin: '0 0 12px' };

const PrivacyPage = () => {
  usePageMeta('Privacy Policy', 'How ADIXI Engineering Services collects and uses personal information from job applications and enquiries.');
  return (
    <section style={{ padding: '150px 40px 100px', background: 'white' }}>
      <div style={{ maxWidth: 820, margin: '0 auto' }}>
        <h1 style={{ fontSize: 42, fontWeight: 800, color: '#111827', margin: '0 0 8px' }}>Privacy Policy</h1>
        <p style={{ fontSize: 14, color: '#6b7280', margin: 0 }}>Last updated: {UPDATED}</p>

        {SECTIONS.map((s) => (
          <div key={s.h}>
            <h2 style={H2}>{s.h}</h2>
            {s.list && (
              <ul style={{ ...P, paddingLeft: 22 }}>
                {s.list.map((li) => <li key={li} style={{ marginBottom: 6 }}>{li}</li>)}
              </ul>
            )}
            {s.p && s.p.map((t) => <p key={t} style={P}>{t}</p>)}
          </div>
        ))}

        <h2 style={H2}>Contact / Grievance</h2>
        <div style={{ background: 'rgb(239, 246, 255)', border: '1px solid #dbeafe', borderRadius: 12, padding: '20px 24px' }}>
          <p style={{ ...P, margin: 0 }}>
            ADIXI Engineering Services Pvt. Ltd.<br />
            Email: <a href="mailto:info@adixi.co.in" style={{ color: '#2563eb' }}>info@adixi.co.in</a><br />
            Phone: <a href="tel:+919335824291" style={{ color: '#2563eb' }}>+91 93358 24291</a><br />
            Kota Basti, Shakti Nagar, Sonbhadra, UP – 231222
          </p>
        </div>
      </div>
    </section>
  );
};

export default PrivacyPage;
