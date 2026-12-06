import { useReveal } from '../utils';

export default function Section({ id, eyebrow, title, intro, children, className = '', tone = '' }) {
  const ref = useReveal();
  return (
    <section id={id} className={`band ${tone} ${className}`}>
      <div className="wrap reveal" ref={ref}>
        {(title || eyebrow) && (
          <header className="sec-head">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            {title && <h2>{title}</h2>}
            {intro && <p className="sec-intro">{intro}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
