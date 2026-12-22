import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Careers from '../components/Careers';
import Benefits from '../components/Benefits';
import { usePageMeta } from '../lib/nav';
import { findJob } from '../data/jobs';
import { jobPostingLd, setJsonLd } from '../lib/jobPosting';

const CareersPage = () => {
  const { jobId } = useParams();
  const job = jobId ? findJob(jobId) : null;
  const open = job && job.active ? job : null;

  usePageMeta(
    open ? `${open.title} Job (${open.id})` : 'Careers & Jobs',
    open
      ? `${open.title} job at ADIXI Engineering, ${open.location}. ${open.qualification}. Apply online with your resume.`
      : 'Jobs at ADIXI Engineering: Mechanical, Electrical, C&I engineers, supervisors, technicians and IBR boiler operators for power and cement plants. Apply online.'
  );

  useEffect(() => {
    setJsonLd('job-posting-ld', open ? jobPostingLd(open) : null);
    return () => setJsonLd('job-posting-ld', null);
  }, [open]);

  return (
    <>
      <Careers />
      <Benefits />
    </>
  );
};

export default CareersPage;
