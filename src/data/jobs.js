// Job openings shown in Careers. Each job has its own link to share on Naukri / LinkedIn:
//   https://adixi.co.in/careers/AESPL-101              (add ?src=naukri or ?src=linkedin to see where applicants came from)
// To close a job set active: false (its link then says the job is closed). Give new jobs a new, unused id.
// Fields left empty ('') are not shown. The form backend (netlify/functions/apply.mjs) checks Job IDs against this list.

export const CATEGORIES = {
  engineering: { en: 'Engineering', hi: 'इंजीनियरिंग' },
  supervision: { en: 'Supervision & Management', hi: 'सुपरविज़न और मैनेजमेंट' },
  technician: { en: 'Technician & Operator', hi: 'टेक्नीशियन और ऑपरेटर' },
  safety: { en: 'Safety & Quality', hi: 'सेफ्टी और क्वालिटी' }
};

const SITE_BASED = 'Pan India (site based)';

// Date the current openings were put on the site. Google Jobs shows it as "posted on" - update it when the list changes.
export const JOBS_POSTED = '2026-12-22';

export const JOBS = [
  {
    id: 'AESPL-101', active: true, category: 'engineering',
    title: 'Mechanical Engineer', hi: 'मैकेनिकल इंजीनियर',
    qualification: 'B.E. / B.Tech or Diploma in Mechanical Engineering',
    experience: '', location: SITE_BASED
  },
  {
    id: 'AESPL-102', active: true, category: 'engineering',
    title: 'Electrical Engineer', hi: 'इलेक्ट्रिकल इंजीनियर',
    qualification: 'B.E. / B.Tech or Diploma in Electrical Engineering',
    experience: '', location: SITE_BASED
  },
  {
    id: 'AESPL-103', active: true, category: 'engineering',
    title: 'Civil Engineer', hi: 'सिविल इंजीनियर',
    qualification: 'B.E. / B.Tech or Diploma in Civil Engineering',
    experience: '', location: SITE_BASED
  },
  {
    id: 'AESPL-104', active: true, category: 'engineering',
    title: 'Instrumentation Engineer', hi: 'इंस्ट्रुमेंटेशन इंजीनियर',
    qualification: 'B.E. / B.Tech or Diploma in Instrumentation / Electronics',
    experience: '', location: SITE_BASED
  },
  {
    id: 'AESPL-105', active: true, category: 'engineering',
    title: 'Control Systems Engineer', hi: 'कंट्रोल सिस्टम्स इंजीनियर',
    qualification: 'B.E. / B.Tech in Instrumentation / Electronics / Electrical, PLC / DCS knowledge',
    experience: '', location: SITE_BASED
  },
  {
    id: 'AESPL-106', active: true, category: 'supervision',
    title: 'Site Supervisor', hi: 'साइट सुपरवाइज़र',
    qualification: 'Diploma / ITI with power or cement plant site experience',
    experience: '', location: SITE_BASED
  },
  {
    id: 'AESPL-107', active: true, category: 'supervision',
    title: 'Project Manager', hi: 'प्रोजेक्ट मैनेजर',
    qualification: 'B.E. / B.Tech (Mechanical / Electrical)',
    experience: '', location: SITE_BASED
  },
  {
    id: 'AESPL-108', active: true, category: 'technician',
    title: 'Maintenance Technician', hi: 'मेंटेनेंस टेक्नीशियन',
    qualification: 'ITI (Fitter / Electrician / Instrument Mechanic)',
    experience: '', location: SITE_BASED
  },
  {
    id: 'AESPL-109', active: true, category: 'safety',
    title: 'Safety Officer', hi: 'सेफ्टी ऑफिसर',
    qualification: 'Degree / Diploma with Industrial Safety course (ADIS / PDIS)',
    experience: '', location: SITE_BASED
  },
  {
    id: 'AESPL-110', active: true, category: 'safety',
    title: 'Quality Control Engineer', hi: 'क्वालिटी कंट्रोल इंजीनियर',
    qualification: 'B.E. / B.Tech or Diploma (Mechanical), QA / QC knowledge',
    experience: '', location: SITE_BASED
  },
  {
    id: 'AESPL-111', active: true, category: 'technician',
    title: 'Boiler Operator', hi: 'बॉयलर ऑपरेटर',
    qualification: '1st / 2nd Class Boiler Operator Certificate (IBR)',
    experience: '', location: SITE_BASED
  },
  {
    id: 'AESPL-112', active: true, category: 'technician',
    title: 'Plant Operator', hi: 'प्लांट ऑपरेटर',
    qualification: 'ITI / Diploma, power plant operation experience',
    experience: '', location: SITE_BASED
  }
];

export const GENERAL_ID = 'GENERAL';
export const findJob = (id) => JOBS.find(j => j.id.toLowerCase() === String(id || '').toLowerCase());
