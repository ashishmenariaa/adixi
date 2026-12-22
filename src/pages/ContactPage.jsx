import React from 'react';
import Contact from '../components/Contact';
import { usePageMeta } from '../lib/nav';

const MAP_SRC = 'https://www.google.com/maps?q=' +
  encodeURIComponent('Kota Basti, Shakti Nagar, Sonbhadra, Uttar Pradesh 231222') + '&output=embed';

const ContactPage = () => {
  usePageMeta('Contact Us',
    'Contact ADIXI Engineering Services: +91 93358 24291, info@adixi.co.in, Kota Basti, Shakti Nagar, Sonbhadra, UP 231222.');
  return (
    <>
      <Contact />
      <section style={{ padding: '0 40px 100px', background: 'white' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <iframe
            title="ADIXI Engineering office location"
            src={MAP_SRC}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            style={{ width: '100%', height: 380, border: 0, borderRadius: 20, display: 'block' }}
          />
        </div>
      </section>
    </>
  );
};

export default ContactPage;
