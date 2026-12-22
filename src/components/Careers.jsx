import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Briefcase, GraduationCap, MapPin, Share2, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATEGORIES, GENERAL_ID, JOBS, findJob } from '../data/jobs';

const MAX_RESUME = 4 * 1024 * 1024; // Netlify functions take ~6 MB per request (base64)

const T = {
  en: {
    title: 'Careers at Adixi',
    subtitle: 'Join our growing engineering workforce across India',
    openings: 'Current Openings',
    jobId: 'Job ID',
    qualification: 'Qualification',
    location: 'Location',
    experience: 'Experience',
    apply: 'Apply',
    share: 'Share',
    copied: 'Job link copied. Paste it on Naukri, LinkedIn or WhatsApp.',
    formTitle: 'Submit Your Application',
    applyingFor: 'Applying for',
    name: 'Full Name',
    email: 'Email Address',
    phone: 'Mobile Number',
    selectPosition: 'Select Position',
    general: 'Other / General Application',
    qualificationPh: 'Qualification (e.g. ITI Fitter, B.Tech Mechanical)',
    locationPh: 'Current City / Location',
    experiencePh: 'Experience (e.g. 3 years)',
    resume: 'Resume: PDF or Word, up to 4 MB',
    submit: 'Submit Application',
    submitting: 'Submitting...',
    needResume: 'Please attach your resume',
    bigResume: 'Resume must be smaller than 4 MB',
    success: (ref) => `Thank you! Your application has been submitted.\n\nReference number: ${ref}\n\nWe will contact you soon.`,
    closed: 'This job is no longer open. You can still send a general application below.',
    notFound: 'This job link is not valid. You can still apply for any opening below.',
    emailResume: ['Trouble uploading? Email your resume to ', ' (write the Job ID in the subject).'],
    fail: 'Failed to submit application. Please try again.',
    consent: ['By submitting, you agree to our ', 'Privacy Policy', '.'],
    errors: {}
  },
  hi: {
    title: 'Adixi में करियर',
    subtitle: 'पूरे भारत में हमारी इंजीनियरिंग टीम से जुड़ें',
    openings: 'वर्तमान भर्तियाँ',
    jobId: 'जॉब आईडी',
    qualification: 'योग्यता',
    location: 'स्थान',
    experience: 'अनुभव',
    apply: 'आवेदन करें',
    share: 'शेयर करें',
    copied: 'जॉब लिंक कॉपी हो गया। इसे Naukri, LinkedIn या WhatsApp पर पेस्ट करें।',
    formTitle: 'अपना आवेदन भेजें',
    applyingFor: 'आवेदन पद',
    name: 'पूरा नाम',
    email: 'ईमेल',
    phone: 'मोबाइल नंबर',
    selectPosition: 'पद चुनें',
    general: 'अन्य / सामान्य आवेदन',
    qualificationPh: 'योग्यता (जैसे ITI फिटर, B.Tech मैकेनिकल)',
    locationPh: 'वर्तमान शहर / स्थान',
    experiencePh: 'अनुभव (जैसे 3 साल)',
    resume: 'रिज़्यूमे: PDF या Word, 4 MB तक',
    submit: 'आवेदन भेजें',
    submitting: 'भेजा जा रहा है...',
    needResume: 'कृपया अपना रिज़्यूमे लगाएँ',
    bigResume: 'रिज़्यूमे 4 MB से छोटा होना चाहिए',
    success: (ref) => `धन्यवाद! आपका आवेदन मिल गया है।\n\nरेफरेंस नंबर: ${ref}\n\nहम जल्द ही आपसे संपर्क करेंगे।`,
    closed: 'यह भर्ती अब बंद है। आप नीचे सामान्य आवेदन भेज सकते हैं।',
    notFound: 'यह जॉब लिंक सही नहीं है। आप नीचे किसी भी पद के लिए आवेदन कर सकते हैं।',
    emailResume: ['अपलोड में दिक्कत? रिज़्यूमे ', ' पर ईमेल करें (सब्जेक्ट में Job ID लिखें)।'],
    fail: 'आवेदन नहीं भेजा जा सका। कृपया दोबारा कोशिश करें।',
    consent: ['आवेदन भेजकर आप हमारी ', 'प्राइवेसी पॉलिसी', ' से सहमत हैं।'],
    // server error codes (netlify/functions/apply.mjs)
    errors: {
      missing_fields: 'कृपया सभी ज़रूरी जानकारी भरें।',
      bad_name: 'कृपया अपना सही नाम लिखें।',
      bad_email: 'कृपया सही ईमेल लिखें।',
      bad_phone: 'कृपया 10 अंकों का सही मोबाइल नंबर लिखें।',
      no_resume: 'कृपया अपना रिज़्यूमे लगाएँ।',
      big_resume: 'रिज़्यूमे 4 MB से छोटा होना चाहिए।',
      bad_type: 'रिज़्यूमे PDF या Word फ़ाइल होनी चाहिए।',
      send_failed: 'अभी आवेदन नहीं भेजा जा सका। कृपया बाद में दोबारा कोशिश करें या रिज़्यूमे info@adixi.co.in पर ईमेल करें।'
    }
  }
};

const activeJobs = JOBS.filter(j => j.active);
const jobLink = (id) => `${window.location.origin}/careers/${id}`;

// /careers/AESPL-101  ->  'AESPL-101'  (old links /jobs/AESPL-101 are moved here by App.js)
const jobIdFromUrl = () => {
  const m = window.location.pathname.match(/^\/(?:careers|jobs)\/([^/]+)\/?$/i);
  return m ? decodeURIComponent(m[1]) : null;
};

const Careers = () => {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('careersLang') || 'en'; } catch (e) { return 'en'; }
  });
  const t = T[lang];
  const [jobId, setJobId] = useState('');
  const [linkNotice, setLinkNotice] = useState('');
  const [sending, setSending] = useState(false);
  const formRef = useRef(null);
  const source = useMemo(() => new URLSearchParams(window.location.search).get('src') || '', []);

  useEffect(() => {
    try { localStorage.setItem('careersLang', lang); } catch (e) { /* private mode */ }
  }, [lang]);

  // Opened from a job link (Naukri / LinkedIn / WhatsApp): pick that job and go to the form.
  useEffect(() => {
    const id = jobIdFromUrl();
    if (!id) return;
    const job = findJob(id);
    if (job && job.active) setJobId(job.id);
    else setLinkNotice(job ? 'closed' : 'notFound');
    setTimeout(() => {
      const target = job && job.active ? formRef.current : document.getElementById('careers');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 400);
  }, []);

  const selectedJob = findJob(jobId);

  const chooseJob = (id) => {
    setJobId(id);
    if (formRef.current) formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const shareJob = async (job) => {
    const url = jobLink(job.id) + '?src=share';
    const text = `${job.title} (${job.id}) - ADIXI Engineering Services`;
    try {
      if (navigator.share) {
        await navigator.share({ title: text, text, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      alert(t.copied + '\n\n' + url);
    } catch (e) {
      if (e && e.name === 'AbortError') return; // closed the share sheet
      window.prompt(t.copied, url);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formEl = e.currentTarget;
    const resume = formEl.resume.files[0];
    if (!resume) { alert(t.needResume); return; }
    if (resume.size > MAX_RESUME) { alert(t.bigResume); return; }

    // All named fields: details, resume, job_id, source, lang and the hidden "website" spam trap.
    const formData = new FormData(formEl);
    setSending(true);
    try {
      // netlify/functions/apply.mjs: mails it via Zoho to info@adixi.co.in and confirms to the applicant
      const response = await fetch('/api/apply', { method: 'POST', body: formData });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(t.errors[result.code] || result.error || t.fail);
      alert(result.ref ? t.success(result.ref) : (result.message || t.success('-')));
      formEl.reset();
      setJobId('');
    } catch (error) {
      console.error(error);
      alert(error.message || t.fail);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="careers" style={{ background: '#f8fafc', padding: '120px 40px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* HEADER + LANGUAGE */}
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <h2 style={{ fontSize: 42, fontWeight: 800, marginBottom: 12, color: '#111827' }}>{t.title}</h2>
          <p style={{ color: '#64748b', fontSize: 18, marginBottom: 24 }}>{t.subtitle}</p>
          <div role="group" aria-label="Language" style={{
            display: 'inline-flex', padding: 4, borderRadius: 999, background: 'white', border: '1px solid #e5e7eb'
          }}>
            {[['en', 'English'], ['hi', 'हिंदी']].map(([code, label]) => (
              <button key={code} type="button" onClick={() => setLang(code)} aria-pressed={lang === code}
                style={{
                  padding: '8px 22px', borderRadius: 999, border: 'none', cursor: 'pointer', fontSize: 14, fontWeight: 700,
                  background: lang === code ? '#2563eb' : 'transparent',
                  color: lang === code ? 'white' : '#475569'
                }}>
                {label}
              </button>
            ))}
          </div>
        </div>

        {linkNotice && (
          <div style={{
            background: '#fffbeb', border: '1px solid #fde68a', color: '#92400e', borderRadius: 12,
            padding: '14px 18px', marginBottom: 32, fontSize: 15
          }}>
            {t[linkNotice]}
          </div>
        )}

        {/* OPENINGS */}
        <div style={{ marginBottom: 64 }}>
          <h3 style={{ fontSize: 26, fontWeight: 700, marginBottom: 24, color: '#111827' }}>{t.openings}</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: 20 }}>
            {activeJobs.map(job => {
              const picked = job.id === jobId;
              return (
                <div key={job.id} id={`job-${job.id}`} className="glow-card" style={{
                  background: 'white', borderRadius: 16, padding: 22, display: 'flex', flexDirection: 'column', gap: 12,
                  border: picked ? '2px solid #2563eb' : '1px solid #e5e7eb',
                  boxShadow: picked ? '0 12px 30px rgba(37,99,235,0.18)' : '0 6px 20px rgba(0,0,0,0.04)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <span style={{
                      fontSize: 12, fontWeight: 700, color: '#2563eb', background: '#eff6ff',
                      padding: '4px 10px', borderRadius: 999, letterSpacing: 0.4, whiteSpace: 'nowrap'
                    }}>{t.jobId}: {job.id}</span>
                    <span style={{ fontSize: 12, color: '#6b7280', textAlign: 'right' }}>{CATEGORIES[job.category]?.[lang]}</span>
                  </div>

                  <h4 style={{ fontSize: 19, fontWeight: 700, color: '#111827', margin: 0 }}>
                    {lang === 'hi' ? job.hi : job.title}
                  </h4>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 14, color: '#4b5563', flex: 1 }}>
                    {job.qualification && (
                      <div style={{ display: 'flex', gap: 8 }}>
                        <GraduationCap size={16} color="#6b7280" style={{ flexShrink: 0, marginTop: 2 }} />
                        <span>{job.qualification}</span>
                      </div>
                    )}
                    {job.experience && (
                      <div style={{ display: 'flex', gap: 8 }}>
                        <Clock size={16} color="#6b7280" style={{ flexShrink: 0, marginTop: 2 }} />
                        <span>{t.experience}: {job.experience}</span>
                      </div>
                    )}
                    {job.location && (
                      <div style={{ display: 'flex', gap: 8 }}>
                        <MapPin size={16} color="#6b7280" style={{ flexShrink: 0, marginTop: 2 }} />
                        <span>{job.location}</span>
                      </div>
                    )}
                  </div>

                  <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
                    <button type="button" onClick={() => chooseJob(job.id)} style={{
                      flex: 1, padding: '11px 14px', borderRadius: 10, border: 'none', cursor: 'pointer',
                      background: '#2563eb', color: 'white', fontWeight: 700, fontSize: 14,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6
                    }}>
                      {t.apply} <ArrowRight size={16} />
                    </button>
                    <button type="button" onClick={() => shareJob(job)} title={t.share} aria-label={`${t.share} ${job.id}`} style={{
                      padding: '11px 14px', borderRadius: 10, cursor: 'pointer', background: 'white',
                      border: '1px solid #e5e7eb', color: '#475569', fontWeight: 600, fontSize: 14,
                      display: 'flex', alignItems: 'center', gap: 6
                    }}>
                      <Share2 size={16} /> {t.share}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* FORM CARD */}
        <div ref={formRef} style={{
          background: 'white', borderRadius: 24, padding: 50, boxSizing: 'border-box',
          boxShadow: '0 30px 60px rgba(0,0,0,0.08)', scrollMarginTop: 100
        }}>
          <h3 style={{ fontSize: 28, fontWeight: 700, marginBottom: selectedJob ? 12 : 30, color: '#111827' }}>
            {t.formTitle}
          </h3>
          {selectedJob && (
            <p style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#2563eb', fontWeight: 600, marginBottom: 26 }}>
              <Briefcase size={18} />
              {t.applyingFor}: {lang === 'hi' ? selectedJob.hi : selectedJob.title} ({selectedJob.id})
            </p>
          )}

          <form onSubmit={handleSubmit}>
            <div className="g2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
              <Input name="name" placeholder={t.name} autoComplete="name" />
              <Input name="phone" type="tel" placeholder={t.phone} autoComplete="tel" inputMode="tel" />
              <Input name="email" type="email" placeholder={t.email} autoComplete="email" />

              <select name="job_id" value={jobId} onChange={e => setJobId(e.target.value)} style={inputStyle} required>
                <option value="">{t.selectPosition}</option>
                {activeJobs.map(job => (
                  <option key={job.id} value={job.id}>
                    {lang === 'hi' ? job.hi : job.title} ({job.id})
                  </option>
                ))}
                <option value={GENERAL_ID}>{t.general}</option>
              </select>

              <Input name="qualification" placeholder={t.qualificationPh} />
              <Input name="location" placeholder={t.locationPh} autoComplete="address-level2" />
            </div>

            <Input name="experience" placeholder={t.experiencePh} style={{ marginTop: 20, width: '100%' }} />

            {/* FILE */}
            <div style={{ marginTop: 20, padding: 18, border: '2px dashed #cbd5f5', borderRadius: 14 }}>
              <input type="file" name="resume" accept=".pdf,.doc,.docx" required style={{ maxWidth: '100%' }} />
              <div style={{ marginTop: 8, fontSize: 13, color: '#64748b' }}>{t.resume}</div>
            </div>

            <input type="hidden" name="source" value={source} />
            <input type="hidden" name="lang" value={lang} />
            {/* Spam trap: hidden from people, bots fill it in */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"
              style={{ position: 'absolute', left: '-9999px', width: 1, height: 1 }} />

            <button type="submit" disabled={sending} style={{
              marginTop: 30, width: '100%', padding: 18, borderRadius: 14, border: 'none',
              background: 'linear-gradient(135deg,#2563eb,#1d4ed8)', color: 'white', fontSize: 16, fontWeight: 700,
              cursor: sending ? 'wait' : 'pointer', opacity: sending ? 0.7 : 1,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6
            }}>
              {sending ? t.submitting : t.submit} <ArrowRight size={18} />
            </button>

            <p style={{ marginTop: 12, textAlign: 'center', fontSize: 13, color: '#64748b' }}>
              {t.consent[0]}<Link to="/privacy" style={{ color: '#2563eb' }}>{t.consent[1]}</Link>{t.consent[2]}
            </p>

            <p style={{ marginTop: 16, textAlign: 'center', fontSize: 14, color: '#64748b' }}>
              {t.emailResume[0]}
              <a href={`mailto:info@adixi.co.in?subject=${encodeURIComponent(`Resume - ${jobId || GENERAL_ID}`)}`}
                style={{ color: '#2563eb', fontWeight: 600 }}>
                info@adixi.co.in
              </a>
              {t.emailResume[1]}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

/* Reusable Input */
const inputStyle = {
  padding: '14px 16px',
  borderRadius: 12,
  border: '1px solid #e5e7eb',
  fontSize: 15,
  outline: 'none',
  boxSizing: 'border-box',
  minWidth: 0
};

const Input = ({ name, type = 'text', placeholder, style, required = true, ...rest }) => (
  <input
    name={name}
    type={type}
    placeholder={placeholder}
    required={required && !['qualification', 'location', 'experience'].includes(name)}
    style={{ ...inputStyle, ...style }}
    {...rest}
  />
);

export default Careers;
