import React from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../lib/nav';

const NotFoundPage = () => {
  usePageMeta('Page not found');
  return (
    <section style={{ padding: '180px 40px 140px', background: 'white', textAlign: 'center' }}>
      <p style={{ fontSize: 64, fontWeight: 800, color: '#2563eb', margin: 0 }}>404</p>
      <h1 style={{ fontSize: 32, fontWeight: 800, color: '#111827', margin: '12px 0' }}>Page not found</h1>
      <p style={{ fontSize: 17, color: '#6b7280', marginBottom: 32 }}>This page does not exist or has moved.</p>
      <Link to="/" style={{
        display: 'inline-block', padding: '14px 32px', borderRadius: 12, background: '#2563eb',
        color: 'white', fontWeight: 700, textDecoration: 'none'
      }}>
        Go to Home
      </Link>
    </section>
  );
};

export default NotFoundPage;
