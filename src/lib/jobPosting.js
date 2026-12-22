// Google for Jobs: structured data for one job, added only on that job's own page (/careers/AESPL-101).
// Google does not want this markup on the list page, so /careers itself gets none.
import { JOBS_POSTED } from '../data/jobs';

const SITE = 'https://adixi.co.in';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function jobPostingLd(job) {
  const parts = [
    `<p>ADIXI Engineering Services Pvt. Ltd. (ISO 9001:2015) is hiring a <strong>${esc(job.title)}</strong> ` +
      'for operation &amp; maintenance, overhaul and project work at power, cement and industrial plants.</p>',
    job.qualification && `<p><strong>Qualification:</strong> ${esc(job.qualification)}</p>`,
    job.experience && `<p><strong>Experience:</strong> ${esc(job.experience)}</p>`,
    `<p><strong>Location:</strong> ${esc(job.location || 'Pan India (site based)')}. ` +
      'Work is at client project sites across India.</p>',
    '<p>PF and ESI as per law.</p>',
    `<p>Apply online with your resume. Job ID: ${esc(job.id)}</p>`
  ];
  return {
    '@context': 'https://schema.org/',
    '@type': 'JobPosting',
    title: job.title,
    description: parts.filter(Boolean).join(''),
    identifier: { '@type': 'PropertyValue', name: 'ADIXI Engineering Services', value: job.id },
    datePosted: job.posted || JOBS_POSTED,
    employmentType: 'FULL_TIME',
    directApply: true,
    url: `${SITE}/careers/${job.id}`,
    hiringOrganization: {
      '@type': 'Organization',
      name: 'ADIXI Engineering Services Pvt. Ltd.',
      sameAs: SITE,
      logo: `${SITE}/logo512.png`
    },
    // Head office. Jobs are site based (said in the description).
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Kota Basti, Shakti Nagar',
        addressLocality: 'Sonbhadra',
        addressRegion: 'Uttar Pradesh',
        postalCode: '231222',
        addressCountry: 'IN'
      }
    }
  };
}

// Put the JSON-LD into <head> while the page is open.
export function setJsonLd(id, data) {
  let tag = document.getElementById(id);
  if (!data) {
    if (tag) tag.remove();
    return;
  }
  if (!tag) {
    tag = document.createElement('script');
    tag.type = 'application/ld+json';
    tag.id = id;
    document.head.appendChild(tag);
  }
  tag.textContent = JSON.stringify(data);
}
