import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

// For plain <a> / <motion.a> buttons: href="/services" onClick={go('/services')}
// moves to the page without reloading it (Ctrl/middle click still opens a new tab).
export function useGo() {
  const navigate = useNavigate();
  return (path) => (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(path);
  };
}

const SITE = 'ADIXI Engineering Services Pvt. Ltd.';
const DEFAULT_DESC =
  'ADIXI Engineering Services: Mechanical, C&I and Civil engineering, O&M / AMC and technical manpower for power and cement plants across India.';

// Browser tab title and Google description for each page.
export function usePageMeta(title, description = DEFAULT_DESC) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE}` : SITE;
    let tag = document.querySelector('meta[name="description"]');
    if (!tag) {
      tag = document.createElement('meta');
      tag.name = 'description';
      document.head.appendChild(tag);
    }
    tag.content = description;
  }, [title, description]);
}

// New page opens at the top (the browser's Back button still restores the old position).
export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
