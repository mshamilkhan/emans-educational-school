import { ageBands, admissionCutoff, school } from '../data/school';
import { parseDate, today, useStored } from '../utils';

function ageOn(dob, on) {
  let y = on.getFullYear() - dob.getFullYear();
  let m = on.getMonth() - dob.getMonth();
  if (on.getDate() < dob.getDate()) m--;
  if (m < 0) { y--; m += 12; }
  return { y, m, years: y + m / 12 };
}

export default function ClassFinder() {
  const [dob, setDob] = useStored('dob', '');
  const t = today();
  let cut = new Date(t.getFullYear(), admissionCutoff.month, admissionCutoff.day);
  if (cut < t) cut = new Date(t.getFullYear() + 1, admissionCutoff.month, admissionCutoff.day);
  const session = `${cut.getFullYear()}–${String(cut.getFullYear() + 1).slice(2)}`;

  let res = null;
  if (dob) {
    const d = parseDate(dob);
    if (d < t) {
      const a = ageOn(d, cut);
      const band = ageBands.find((b) => a.years >= b.min && a.years < b.max);
      const idx = ageBands.indexOf(band);
      res = { a, band, prev: ageBands[idx - 1], next: ageBands[idx + 1] };
    }
  }
  const tooYoung = res && !res.band && res.a.years < ageBands[0].min;

  return (
    <div className="tool two">
      <div className="tool-inputs">
        <label className="field"><span>Child's date of birth</span>
          <input type="date" value={dob} max={`${t.getFullYear()}-12-31`} onChange={(e) => setDob(e.target.value)} />
        </label>
        <p className="fine">
          Class placement is based on the child's age on {admissionCutoff.label} {cut.getFullYear()}, the start of
          session {session}. Final placement follows a short assessment.
        </p>
        <div className="band-table">
          {ageBands.map((b) => (
            <div key={b.cls} className={res?.band === b ? 'on' : ''}>
              <span>{b.cls}</span><span className="num">{b.min} – {b.max} yrs</span>
            </div>
          ))}
        </div>
      </div>
      <div className="result">
        {!res && <><p className="result-label">Recommended class</p><p className="result-big muted">Enter a date of birth</p><p className="result-sub">We'll calculate age on the cut-off date and suggest a class.</p></>}
        {res && (
          <>
            <p className="result-label">Recommended class for {session}</p>
            <p className="result-big">{res.band ? res.band.cls : tooYoung ? 'Not yet eligible' : 'Above Class 7'}</p>
            <p className="result-sub">
              Age on {admissionCutoff.label}: <b>{res.a.y} years {res.a.m} months</b>
            </p>
            {res.band && (
              <p className="fine">
                {res.prev && `Younger children in this range may start in ${res.prev.cls}. `}
                {res.next && `Children with strong prior schooling may be assessed for ${res.next.cls}.`}
              </p>
            )}
            {tooYoung && <p className="fine">PG starts from {ageBands[0].min} years. Register your interest and we'll contact you before the following session.</p>}
            {res.band && <a href="#apply" className="btn btn-primary btn-sm">Apply for {res.band.cls}</a>}
            {!res.band && !tooYoung && <p className="fine">Emans currently teaches PG to Class 7. Call {school.phone} if you would like to discuss placement.</p>}
          </>
        )}
      </div>
    </div>
  );
}
