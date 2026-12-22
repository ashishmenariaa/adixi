import React from 'react';
import Projects from '../components/Projects';
import Partnerships from '../components/Partnerships';
import { usePageMeta } from '../lib/nav';

const ProjectsPage = () => {
  usePageMeta('Projects & Partners',
    'ADIXI Engineering projects: boiler erection and C&I commissioning, power plant AMC and manpower supply in India and Zambia, with Thermax Limited.');
  return (
    <>
      <Projects />
      <Partnerships />
    </>
  );
};

export default ProjectsPage;
