import Icon from '../components/Icon';
import { fees } from '../data/school';
import { money, useStored } from '../utils';

const newChild = () => ({ level: 'Class 1' });

export default function FeeCalculator() {
  const [kids, setKids] = useStored('fee-kids-v3', [newChild()]);
  const [months, setMonths] = useStored('fee-months', 12);

  const update = (i, v) => setKids(kids.map((c, j) => (j === i ? { level: v } : c)));
  const monthly = kids.length * fees.perStudent;
  const total = monthly * months;

  return (
    <div className="tool two">
      <div className="tool-inputs">
        <div className="fee-flat">
          <span className="fee-flat-amt">{money(fees.perStudent)}</span>
          <span>per student, per month · same fee for every class, PG to Class 7</span>
        </div>
        {kids.map((c, i) => (
          <div className="kid" key={i}>
            <div className="kid-head">
              <b>Child {i + 1}</b>
              {kids.length > 1 && (
                <button className="btn-text sm" onClick={() => setKids(kids.filter((_, j) => j !== i))}>Remove</button>
              )}
            </div>
            <label className="field"><span>Class</span>
              <select value={c.level} onChange={(e) => update(i, e.target.value)}>
                {fees.levels.map((l) => <option key={l}>{l}</option>)}
              </select>
            </label>
          </div>
        ))}
        {kids.length < 8 && (
          <button className="btn btn-ghost btn-sm" onClick={() => setKids([...kids, newChild()])}>
            <Icon name="plus" size={16} /> Add another child
          </button>
        )}
        <div className="field">
          <span>Plan for</span>
          <div className="seg" role="group" aria-label="Number of months">
            {[1, 3, 6, 12].map((m) => (
              <button key={m} className={months === m ? 'on' : ''} aria-pressed={months === m} onClick={() => setMonths(m)}>
                {m === 1 ? '1 month' : m === 12 ? 'Full year' : `${m} months`}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="result">
        <p className="result-label">Monthly fee for {kids.length} {kids.length === 1 ? 'child' : 'children'}</p>
        <p className="result-big">{money(monthly)}</p>
        <p className="result-sub">
          {months === 1 ? 'For one month' : <>Total for {months === 12 ? 'the full year' : `${months} months`}: <b>{money(total)}</b></>}
        </p>
        <table className="breakdown">
          <thead><tr><th>Child</th><th>Class</th><th>Monthly</th></tr></thead>
          <tbody>
            {kids.map((k, i) => (
              <tr key={i}>
                <td>Child {i + 1}</td>
                <td>{k.level}</td>
                <td className="num">{money(fees.perStudent)}</td>
              </tr>
            ))}
            <tr className="sub"><td colSpan="2">Total per month</td><td className="num">{money(monthly)}</td></tr>
          </tbody>
        </table>
        <a href="#apply" className="btn btn-primary btn-sm">Apply now</a>
      </div>
    </div>
  );
}
