import Icon from './Icon';
import { school, stats, events, img, srcSet } from '../data/school';
import { fmtDate, parseDate, today } from '../utils';

export default function Hero() {
  const next = events.find((e) => parseDate(e.date) >= today());
  return (
    <section className="hero" id="top">
      <div className="hero-grid wrap">
        <div className="hero-copy">
          <p className="pill">
            <span className="dot" /> Admissions open · {school.classesLabel} · Session {school.session}
          </p>
          <h1>{school.tagline}</h1>
          <p className="lead">{school.intro}</p>
          <div className="hero-cta">
            <a href="#apply" className="btn btn-primary">
              Start your application <Icon name="arrow" size={18} />
            </a>
            <a href="#tools" className="btn btn-ghost">Fees & tools</a>
          </div>
          {next && (
            <a href="#news" className="next-event">
              <span className="next-date">
                <b>{fmtDate(next.date, { day: 'numeric' })}</b>
                {fmtDate(next.date, { month: 'short' })}
              </span>
              <span>
                <small>Coming up</small>
                {next.title}
              </span>
              <Icon name="arrow" size={18} />
            </a>
          )}
        </div>
        <div className="hero-art">
          <img
            className="hero-photo"
            src={img(school.heroImage, 1400)}
            srcSet={srcSet(school.heroImage)}
            sizes="(max-width: 900px) 92vw, 560px"
            alt="Smiling Emans students in uniform during an outdoor English activity"
            width="1400"
            height="1120"
            fetchpriority="high"
          />
          <div className="hero-badge">
            <img src="images/crest.png" alt="" width="36" height="40" />
            <span>
              <b>Daska Road</b>
              <small>Motra · Alo Mahar</small>
            </span>
          </div>
        </div>
      </div>
      <div className="wrap">
        <dl className="stats">
          {stats.map((s) => (
            <div key={s.label}>
              <dt>{s.value}</dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
