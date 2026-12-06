import { useState } from 'react';
import Section from './Section';
import Icon from './Icon';
import { programs, img, srcSet } from '../data/school';

export default function Programs() {
  const [sel, setSel] = useState(programs[0].id);
  const p = programs.find((x) => x.id === sel);
  return (
    <Section
      id="academics"
      tone="tone-soft"
      eyebrow="Academics"
      title="Three stages, from PG to Class 7"
      intro="Each stage builds deliberately on the last, so children move up with confidence, not gaps."
    >
      <div className="prog">
        <div className="prog-tabs" role="tablist" aria-label="School stages">
          {programs.map((x) => (
            <button
              key={x.id}
              role="tab"
              id={`tab-${x.id}`}
              aria-selected={sel === x.id}
              aria-controls="prog-panel"
              className={`prog-tab ${sel === x.id ? 'on' : ''}`}
              onClick={() => setSel(x.id)}
            >
              <span className="prog-stage">{x.stage}</span>
              <span className="prog-grades">{x.grades}</span>
            </button>
          ))}
        </div>
        <div className="prog-panel" id="prog-panel" role="tabpanel" aria-labelledby={`tab-${p.id}`} key={p.id}>
          <div className="prog-art"><img src={img(p.img)} srcSet={srcSet(p.img)} sizes="(max-width: 900px) 92vw, 440px" alt={`${p.stage} students at Emans`} loading="lazy" /></div>
          <div className="prog-body">
            <p className="eyebrow">{p.ages}</p>
            <h3>{p.stage}</h3>
            <p>{p.text}</p>
            <ul className="checks">
              {p.points.map((pt) => (
                <li key={pt}><Icon name="check" size={18} /> {pt}</li>
              ))}
            </ul>
            <a className="link" href="#tools">See timetable & fees <Icon name="arrow" size={16} /></a>
          </div>
        </div>
      </div>
    </Section>
  );
}
