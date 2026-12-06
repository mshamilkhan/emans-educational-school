import { useState } from 'react';
import Section from './Section';
import Icon from './Icon';
import { admissionSteps, documents, fees, school } from '../data/school';
import { useStored, sendEnquiry, mailtoLink } from '../utils';

const empty = { child: '', dob: '', gender: '', grade: '', prevSchool: '', parent: '', relation: 'Father', phone: '', email: '', area: '', notes: '' };
const stepNames = ['Student', 'Parent', 'Review'];

// To receive applications on a server, replace the WhatsApp hand-off in
// `submit` with a fetch() to your form backend (e.g. Formspree, Google Forms, your API).
function Field({ label, error, opt, children }) {
  return (
    <label className={`field ${error ? 'err' : ''}`}>
      <span>{label}{opt && <i> · optional</i>}</span>
      {children}
      {error && <em role="alert">{error}</em>}
    </label>
  );
}

export default function Admissions() {
  const [form, setForm] = useStored('application-v2', empty);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed
  const [copied, setCopied] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const validate = (s) => {
    const er = {};
    if (s === 0) {
      if (!form.child.trim()) er.child = 'Enter the student’s name';
      if (!form.dob) er.dob = 'Enter date of birth';
      if (!form.grade) er.grade = 'Choose a class';
    }
    if (s === 1) {
      if (!form.parent.trim()) er.parent = 'Enter parent or guardian name';
      if (!/^[+\d][\d\s-]{9,}$/.test(form.phone.trim())) er.phone = 'Enter a valid phone number';
      if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) er.email = 'Check the email address';
    }
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const next = () => validate(step) && setStep(step + 1);

  const summary = [
    `Admission enquiry · ${school.name}`,
    `Student: ${form.child} (${form.gender || '—'})`,
    `Date of birth: ${form.dob}`,
    `Class applying for: ${form.grade}`,
    form.prevSchool && `Previous school: ${form.prevSchool}`,
    `Parent: ${form.parent} (${form.relation})`,
    `Phone: ${form.phone}`,
    form.email && `Email: ${form.email}`,
    form.area && `Area: ${form.area}`,
    form.notes && `Notes: ${form.notes}`,
  ].filter(Boolean).join('\n');

  const subject = `Admission enquiry: ${form.child} (${form.grade})`;

  const submit = async (e) => {
    e.preventDefault();
    if (step < 2) return next();
    setStatus('sending');
    try {
      await sendEnquiry(subject, {
        'Student name': form.child, 'Date of birth': form.dob, Gender: form.gender || '—',
        'Applying for': form.grade, 'Previous school': form.prevSchool || '—',
        'Parent / guardian': `${form.parent} (${form.relation})`, Phone: form.phone,
        email: form.email || undefined, Area: form.area || '—', Notes: form.notes || '—',
      });
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const reset = () => { setForm(empty); setStep(0); setStatus('idle'); };

  return (
    <Section
      id="admissions"
      tone="tone-soft"
      eyebrow={`Admissions ${school.session}`}
      title="Joining Emans is simple"
      intro="Four clear steps from first enquiry to first day. Our admissions team will guide you through each one."
    >
      <ol className="steps">
        {admissionSteps.map((s, i) => (
          <li key={s.title}>
            <span className="step-n">{i + 1}</span>
            <b>{s.title}</b>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>

      <div className="apply" id="apply">
        <aside className="apply-side">
          <h3>Documents you'll need</h3>
          <ul className="checks">
            {documents.map((d) => <li key={d}><Icon name="doc" size={18} /> {d}</li>)}
          </ul>
          <div className="apply-note">
            <b>Prefer to talk?</b>
            <p>Visit us on Daska Road near Motra and Alo Mahar, or call <span className="nowrap">{school.phone}</span> during school hours.</p>
          </div>
        </aside>

        <form className="apply-form" onSubmit={submit} noValidate>
          {status === 'sent' ? (
            <div className="done">
              <span className="done-icon"><Icon name="check" size={28} /></span>
              <h3>Thank you, your enquiry has been sent</h3>
              <p>Our admissions team has received the details for {form.child} and will call you on <span className="nowrap">{form.phone}</span> soon.</p>
              <div className="row">
                <button type="button" className="btn btn-primary" onClick={reset}>Send another enquiry</button>
              </div>
            </div>
          ) : status === 'failed' ? (
            <div className="done">
              <span className="done-icon warn"><Icon name="mail" size={26} /></span>
              <h3>We couldn’t send it from this page</h3>
              <p>Your answers are saved. Send them by email instead, or copy them and share them with the school.</p>
              <pre className="summary">{summary}</pre>
              <div className="row">
                <a className="btn btn-primary" href={mailtoLink(subject, summary)}>Send by email <Icon name="arrow" size={18} /></a>
                <button type="button" className="btn btn-ghost" onClick={copy}><Icon name="copy" size={18} /> {copied ? 'Copied' : 'Copy details'}</button>
                <button type="button" className="btn btn-text" onClick={() => setStatus('idle')}>Try again</button>
              </div>
              <p className="fine">Email: <span className="nowrap">{school.enquiryEmail}</span></p>
            </div>
          ) : (
            <>
              <div className="form-steps" aria-label="Form progress">
                {stepNames.map((n, i) => (
                  <span key={n} className={i === step ? 'on' : i < step ? 'past' : ''}>
                    <i>{i < step ? <Icon name="check" size={14} /> : i + 1}</i> {n}
                  </span>
                ))}
              </div>

              {step === 0 && (
                <div className="grid2">
                  <Field error={errors.child} label="Student's full name"><input value={form.child} onChange={set('child')} autoComplete="off" /></Field>
                  <Field error={errors.dob} label="Date of birth"><input type="date" value={form.dob} onChange={set('dob')} /></Field>
                  <Field error={errors.gender} label="Gender" opt>
                    <select value={form.gender} onChange={set('gender')}>
                      <option value="">Select</option><option>Girl</option><option>Boy</option>
                    </select>
                  </Field>
                  <Field error={errors.grade} label="Applying for">
                    <select value={form.grade} onChange={set('grade')}>
                      <option value="">Select class</option>
                      {fees.levels.map((l) => <option key={l}>{l}</option>)}
                    </select>
                  </Field>
                  <Field error={errors.prevSchool} label="Previous school" opt><input value={form.prevSchool} onChange={set('prevSchool')} /></Field>
                </div>
              )}

              {step === 1 && (
                <div className="grid2">
                  <Field error={errors.parent} label="Parent / guardian name"><input value={form.parent} onChange={set('parent')} autoComplete="name" /></Field>
                  <Field error={errors.relation} label="Relation">
                    <select value={form.relation} onChange={set('relation')}>
                      <option>Father</option><option>Mother</option><option>Guardian</option>
                    </select>
                  </Field>
                  <Field error={errors.phone} label="Mobile number"><input type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" placeholder="03XX XXXXXXX" /></Field>
                  <Field error={errors.email} label="Email" opt><input type="email" value={form.email} onChange={set('email')} autoComplete="email" /></Field>
                  <Field error={errors.area} label="Residential area" opt><input value={form.area} onChange={set('area')} /></Field>
                  <Field error={errors.notes} label="Anything we should know?" opt><textarea rows="3" value={form.notes} onChange={set('notes')} /></Field>
                </div>
              )}

              {step === 2 && (
                <dl className="review">
                  {[
                    ['Student', form.child], ['Date of birth', form.dob], ['Class', form.grade],
                    ['Previous school', form.prevSchool || '—'], ['Parent', `${form.parent} (${form.relation})`],
                    ['Phone', form.phone], ['Email', form.email || '—'], ['Area', form.area || '—'],
                  ].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                </dl>
              )}

              <div className="row form-nav">
                {step > 0 && <button type="button" className="btn btn-ghost" onClick={() => setStep(step - 1)}>Back</button>}
                <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                  {step < 2 ? 'Continue' : status === 'sending' ? 'Sending…' : 'Send enquiry'} <Icon name="arrow" size={18} />
                </button>
              </div>
            </>
          )}
        </form>
      </div>
    </Section>
  );
}
