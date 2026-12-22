// Writes public/sitemap.xml before every build (npm "prebuild"): all pages + one link per open job.
import { writeFileSync } from 'node:fs';
import { JOBS } from '../src/data/jobs.js';

const SITE = 'https://adixi.co.in';
const today = new Date().toISOString().slice(0, 10);

const pages = [
  ['/', '1.0'],
  ['/about', '0.8'],
  ['/services', '0.9'],
  ['/projects', '0.8'],
  ['/careers', '0.9'],
  ['/contact', '0.8'],
  ['/privacy', '0.3'],
  ...JOBS.filter((j) => j.active).map((j) => [`/careers/${j.id}`, '0.7'])
];

const xml =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  pages.map(([path, pr]) =>
    `  <url><loc>${SITE}${path}</loc><lastmod>${today}</lastmod><priority>${pr}</priority></url>`
  ).join('\n') +
  '\n</urlset>\n';

writeFileSync(new URL('../public/sitemap.xml', import.meta.url), xml);
console.log(`sitemap.xml: ${pages.length} links`);
