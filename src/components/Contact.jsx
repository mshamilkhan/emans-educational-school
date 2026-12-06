import { useState } from 'react';
import Section from './Section';
import Icon from './Icon';
import { school } from '../data/school';
import { sendEnquiry, mailtoLink } from '../utils';

const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Emans Educational System Daska Road Motra Sialkot')}`;

export default function Contact() {
  const [f, setF] = useState({ name: '', phone: '', topic: 'Admissions', msg: '' });
  const [status, setStatus] = useState('idle');
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); if (status !== 'sending') setStatus('idle'); };
  const valid = f.name.trim() && f.phone.trim() && f.msg.trim();
  const subject = `${f.topic} enquiry from ${f.name}`;
  const text = `Name: ${f.name}\nPhone: ${f.phone}\nTopic: ${f.topic}\n\n${f.msg}`;

  const submit = async (e) => {
    e.preventDefault();
    if (!valid) return;
    setStatus('sending');
    try {
      await sendEnquiry(subject, { Name: f.name, Phone: f.phone, Topic: f.topic, Message: f.msg });
      setStatus('sent');
      setF({ name: '', phone: '', topic: 'Admissions', msg: '' });
    } catch {
      setStatus('failed');
    }
  };

  const info = [
    { icon: 'pin', label: 'Address', value: school.address },
    { icon: 'phone', label: 'Phone', value: school.phone },
    { icon: 'mail', label: 'Email', value: school.email },
    { icon: 'clock', label: 'School hours', value: school.hours },
    { icon: 'book', label: 'Uniforms & books', value: `Available at ${school.bookshop}` },
  ];

  return (
    <Section id="contact" tone="tone-deep" eyebrow="Contact" title="Visit us on Daska Road">
      <div className="contact">
        <div>
          <p className="contact-lead">
            Emans Educational System serves families in <b>Motra</b>, <b>Alo Mahar</b> and the villages along <b>Daska Road</b>.
            Come and see the school. No appointment needed during school hours.
          </p>
          <ul className="info">
            {info.map((i) => (
              <li key={i.label}>
                <span className="info-icon"><Icon name={i.icon} /></span>
                <span><small>{i.label}</small>{i.value}</span>
              </li>
            ))}
          </ul>
          <div className="socials">
            <a href={mapUrl} target="_blank" rel="noreferrer" className="social"><Icon name="pin" /> Get directions</a>
            <a href={school.facebook} target="_blank" rel="noreferrer" className="social"><Icon name="facebook" /> Facebook</a>
            <a href={school.instagram} target="_blank" rel="noreferrer" className="social"><Icon name="instagram" /> Instagram</a>
          </div>
        </div>
        <form className="contact-form" onSubmit={submit} noValidate>
          {status === 'sent' ? (
            <div className="sent">
              <span className="done-icon"><Icon name="check" size={26} /></span>
              <h3>Message sent</h3>
              <p>Thank you. The school office will get back to you soon.</p>
              <button type="button" className="btn btn-outline-light" onClick={() => setStatus('idle')}>Send another message</button>
            </div>
          ) : (
            <>
              <h3 className="form-title">Send us a message</h3>
              <div className="grid2">
                <label className="field"><span>Your name</span><input value={f.name} onChange={set('name')} required autoComplete="name" /></label>
                <label className="field"><span>Phone</span><input type="tel" value={f.phone} onChange={set('phone')} required autoComplete="tel" placeholder="03XX XXXXXXX" /></label>
              </div>
              <label className="field"><span>Topic</span>
                <select value={f.topic} onChange={set('topic')}>
                  {['Admissions', 'Fees', 'Academics', 'Uniforms & books', 'Something else'].map((t) => <option key={t}>{t}</option>)}
                </select>
              </label>
              <label className="field"><span>Message</span><textarea rows="4" value={f.msg} onChange={set('msg')} required /></label>
              {status === 'failed' && (
                <p className="form-error" role="alert">
                  This page couldn’t send your message. <a href={mailtoLink(subject, text)}>Send it by email instead</a> to {school.enquiryEmail}.
                </p>
              )}
              <button className="btn btn-light" type="submit" disabled={!valid || status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send message'} <Icon name="arrow" size={18} />
              </button>
            </>
          )}
        </form>
      </div>
    </Section>
  );
}
