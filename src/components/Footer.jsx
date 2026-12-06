import { Logo, links } from './Nav';
import Icon from './Icon';
import { school } from '../data/school';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Logo />
          <p className="muted">{school.tagline} A school for families in Motra, Alo Mahar and along Daska Road, from PG to Class 7.</p>
        </div>
        <nav aria-label="Footer">
          <b>Explore</b>
          {links.map((l) => <a key={l.id} href={`#${l.id}`}>{l.label}</a>)}
        </nav>
        <div>
          <b>Visit</b>
          <p className="muted">{school.address}</p>
          <p className="muted nowrap">{school.phone}</p>
          <p className="muted">Uniforms & books: {school.bookshop}</p>
        </div>
        <div>
          <b>Follow</b>
          <a href={school.facebook} target="_blank" rel="noreferrer"><Icon name="facebook" size={16} /> Facebook</a>
          <a href={school.instagram} target="_blank" rel="noreferrer"><Icon name="instagram" size={16} /> {school.instagramHandle}</a>
        </div>
      </div>
      <div className="wrap footer-base">
        <span>© {new Date().getFullYear()} {school.name}</span>
        <span className="muted">Emans Educational System · Daska Road · Motra · Alo Mahar · Sialkot</span>
      </div>
    </footer>
  );
}
