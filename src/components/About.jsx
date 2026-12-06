import Section from './Section';
import Icon from './Icon';
import { pillars, school } from '../data/school';

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="Our approach"
      title="An education that shapes the whole child"
      intro={`At ${school.name}, academic rigour and good character are not separate goals. We teach both, every day, with patience and high expectations.`}
    >
      <div className="pillars">
        {pillars.map((p) => (
          <article key={p.title} className="pillar">
            <span className="pillar-icon"><Icon name={p.icon} size={24} /></span>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
