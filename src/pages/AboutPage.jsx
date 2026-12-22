import React from 'react';
import About from '../components/About';
import CoreValues from '../components/CoreValues';
import { usePageMeta } from '../lib/nav';

const AboutPage = () => {
  usePageMeta('About Us',
    'About ADIXI Engineering Services Pvt. Ltd. (AESPL), Sonbhadra UP: ISO 9001:2015 certified engineering, O&M and manpower company for power and cement plants.');
  return (
    <>
      <About />
      <CoreValues />
    </>
  );
};

export default AboutPage;
