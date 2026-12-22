import React from 'react';
import Services from '../components/Services';
import { usePageMeta } from '../lib/nav';

const ServicesPage = () => {
  usePageMeta('Services',
    'Boiler and turbine maintenance, C&I (SCADA, DCS, PLC), civil works, O&M / AMC, technical manpower, BESS and STP / ETP services by ADIXI Engineering.');
  return <Services />;
};

export default ServicesPage;
