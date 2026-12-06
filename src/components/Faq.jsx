import { useState } from 'react';
import Section from './Section';
import Icon from './Icon';
import { faqs } from '../data/school';

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <Section id="faq" eyebrow="Questions" title="What parents often ask">
      <div className="faq">
        {faqs.map((f, i) => (
          <div key={f.q} className={`faq-item ${open === i ? 'open' : ''}`}>
            <h3>
              <button aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
                {f.q}
                <Icon name={open === i ? 'minus' : 'plus'} />
              </button>
            </h3>
            <div className="faq-a" id={`faq-${i}`} role="region" hidden={open !== i}>
              <p>{f.a}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
