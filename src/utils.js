import { useEffect, useRef, useState } from 'react';
import { school } from './data/school';

export const money = (n) => `${school.currency} ${Math.round(n).toLocaleString('en-US')}`;

// Parse YYYY-MM-DD as a local date (not UTC)
export const parseDate = (s) => {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export const fmtDate = (s, opts = { day: 'numeric', month: 'short', year: 'numeric' }) =>
  parseDate(s).toLocaleDateString('en-GB', opts);

export const today = () => {
  const n = new Date();
  return new Date(n.getFullYear(), n.getMonth(), n.getDate());
};

export function useStored(key, initial) {
  const [v, setV] = useState(() => {
    try {
      const s = localStorage.getItem('emans:' + key);
      return s ? JSON.parse(s) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem('emans:' + key, JSON.stringify(v));
    } catch {
      /* storage unavailable */
    }
  }, [key, v]);
  return [v, setV];
}

// Fade sections in as they scroll into view
export function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) {
      el?.classList.add('in');
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('in');
          io.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

// Delivers a form to the school's inbox through FormSubmit (formsubmit.co).
// The very first submission triggers a one-time activation email to the inbox;
// after clicking "Activate", every enquiry arrives as a neat table.
export async function sendEnquiry(subject, fields) {
  const res = await fetch(`https://formsubmit.co/ajax/${school.enquiryEmail}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ _subject: subject, _template: 'table', _captcha: 'false', ...fields }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || String(data.success) !== 'true') throw new Error(data.message || 'Could not send');
  return data;
}

export const mailtoLink = (subject, text) =>
  `mailto:${school.enquiryEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
