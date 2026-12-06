import { useEffect, useState } from 'react';
import Icon from './Icon';
import { school } from '../data/school';

export const links = [
  { id: 'about', label: 'About' },
  { id: 'academics', label: 'Academics' },
  { id: 'tools', label: 'Tools' },
  { id: 'news', label: 'News & events' },
  { id: 'admissions', label: 'Admissions' },
  { id: 'contact', label: 'Contact' },
];

export function Logo({ onDark = false }) {
  return (
    <a href="#top" className="logo" aria-label={`${school.name} home`}>
      <img src="images/crest.png" alt="" className="logo-crest" width="40" height="44" />
      <img
        src={onDark ? 'images/wordmark-white.png' : 'images/wordmark.png'}
        alt={school.name}
        className="logo-word"
        width="128"
        height="44"
      />
    </a>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      let cur = '';
      for (const l of links) {
        const el = document.getElementById(l.id);
        if (el && el.getBoundingClientRect().top < 140) cur = l.id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <Logo onDark />
        <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Main">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} className={active === l.id ? 'active' : ''} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="#apply" className="btn btn-primary nav-cta-mobile" onClick={() => setOpen(false)}>
            Apply for {school.session}
          </a>
        </nav>
        <div className="nav-actions">
          <a href="#apply" className="btn btn-primary btn-sm nav-cta">Apply now</a>
          <button className="icon-btn nav-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
            <Icon name={open ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </div>
    </header>
  );
}
