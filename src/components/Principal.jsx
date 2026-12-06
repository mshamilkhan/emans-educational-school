import Section from './Section';
import { principal } from '../data/school';

export default function Principal() {
  return (
    <Section id="principal" tone="tone-deep" className="principal">
      <figure className="quote">
        <svg className="quote-mark" viewBox="0 0 48 36" aria-hidden="true"><path d="M0 36V20Q0 4 18 0l2 5Q9 9 9 18h9v18zm28 0V20q0-16 18-20l2 5q-11 4-11 13h9v18z" fill="currentColor" /></svg>
        <blockquote>{principal.message}</blockquote>
        <figcaption>
          <span className="avatar" aria-hidden="true">
            <svg viewBox="0 0 32 32" width="22" height="22"><path d="M10 22V10h12M10 16h9M10 22h12" stroke="currentColor" strokeWidth="2.6" fill="none" strokeLinecap="round" /></svg>
          </span>
          <span><b>{principal.name}</b><small>{principal.role}</small></span>
        </figcaption>
      </figure>
    </Section>
  );
}
