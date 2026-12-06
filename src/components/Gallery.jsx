import { useRef } from 'react';
import Section from './Section';
import Icon from './Icon';
import { gallery, school, img, srcSet } from '../data/school';

export default function Gallery() {
  const track = useRef(null);
  const go = (dir) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector('.g-item');
    el.scrollBy({ left: dir * ((card?.offsetWidth || 300) + 20), behavior: 'smooth' });
  };
  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  };
  return (
    <Section id="life" eyebrow="Campus life" title="Days full of discovery">
      <div className="g-head">
        <p className="sec-intro">
          Colour days, computer labs, science projects and everyday joy. Follow daily moments on{' '}
          <a href={school.instagram} target="_blank" rel="noreferrer">Instagram</a> and{' '}
          <a href={school.facebook} target="_blank" rel="noreferrer">Facebook</a>.
        </p>
        <div className="g-nav">
          <button className="icon-btn" onClick={() => go(-1)} aria-label="Previous photo"><Icon name="left" /></button>
          <button className="icon-btn" onClick={() => go(1)} aria-label="Next photo"><Icon name="right" /></button>
        </div>
      </div>
      <div className="g-track" ref={track} tabIndex={0} onKeyDown={onKey} aria-label="Campus gallery">
        {gallery.map((g) => (
          <figure key={g.caption} className="g-item">
            <div className="g-img">
              <img src={img(g.img)} srcSet={srcSet(g.img)} sizes="(max-width: 600px) 80vw, 380px" alt={g.caption} loading="lazy" width="800" height="600" />
            </div>
            <figcaption>{g.caption}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
