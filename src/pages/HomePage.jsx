import React from 'react';
import Hero from '../components/Hero';
import TrustedBy from '../components/TrustedBy';
import Stats from '../components/Stats';
import HomeExplore from '../components/HomeExplore';
import WhyAESPL from '../components/WhyAESPL';
import { usePageMeta } from '../lib/nav';

const HomePage = () => {
  usePageMeta('');
  return (
    <>
      <Hero />
      <TrustedBy />
      <Stats />
      <HomeExplore />
      <WhyAESPL />
    </>
  );
};

export default HomePage;
