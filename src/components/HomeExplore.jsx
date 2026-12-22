import React from 'react';
import { Link } from 'react-router-dom';
import { Wrench, FolderKanban, Users, Building2, ArrowRight } from 'lucide-react';

// Home page: short cards that lead to the other pages.
const cards = [
  {
    Icon: Wrench, to: '/services', title: 'Our Services',
    text: 'Mechanical, C&I and Civil works, O&M / AMC, BESS and STP / ETP services for power and cement plants.'
  },
  {
    Icon: FolderKanban, to: '/projects', title: 'Projects & Partners',
    text: 'Boiler commissioning, power plant AMC and manpower supply across India and in Zambia, with Thermax Limited.'
  },
  {
    Icon: Users, to: '/careers', title: 'Careers',
    text: 'Openings for engineers, supervisors, technicians and IBR boiler operators. Apply online in English or Hindi.'
  },
  {
    Icon: Building2, to: '/about', title: 'About AESPL',
    text: 'Who we are, our mission, values and certifications.'
  }
];

const HomeExplore = () => (
  <section style={{ padding: '110px 40px', background: 'white' }}>
    <div style={{ maxWidth: 1300, margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: 56 }}>
        <p style={{ fontSize: 13, fontWeight: 700, color: '#2563eb', letterSpacing: 1, marginBottom: 10 }}>EXPLORE</p>
        <h2 style={{ fontSize: 42, fontWeight: 800, color: '#111827', marginBottom: 14 }}>What We Do at AESPL</h2>
        <p style={{ fontSize: 18, color: '#6b7280', maxWidth: 620, margin: '0 auto' }}>
          End-to-end engineering, maintenance and manpower for power, cement and industrial plants
        </p>
      </div>

      <div className="g4" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
        {cards.map(({ Icon, to, title, text }) => (
          <Link key={to} to={to} className="explore-card" style={{
            display: 'flex', flexDirection: 'column', gap: 14, padding: 30, borderRadius: 18,
            background: '#f9fafb', border: '1px solid #e5e7eb', textDecoration: 'none'
          }}>
            <div style={{
              width: 52, height: 52, borderRadius: 14, background: '#eff6ff',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <Icon size={24} color="#2563eb" />
            </div>
            <h3 style={{ fontSize: 20, fontWeight: 700, color: '#111827', margin: 0 }}>{title}</h3>
            <p style={{ fontSize: 15, color: '#6b7280', lineHeight: 1.6, margin: 0, flex: 1 }}>{text}</p>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#2563eb', fontWeight: 700, fontSize: 15 }}>
              View <ArrowRight size={16} />
            </span>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default HomeExplore;
