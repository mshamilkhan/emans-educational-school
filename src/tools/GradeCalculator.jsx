import Icon from '../components/Icon';
import { defaultSubjects, gradeScale } from '../data/school';
import { useStored } from '../utils';

const gradeFor = (p) => gradeScale.find((g) => p >= g.min);
const init = defaultSubjects.map((s) => ({ name: s, got: '', total: 100 }));

export default function GradeCalculator() {
  const [rows, setRows] = useStored('grades', init);
  const upd = (i, k, v) => setRows(rows.map((r, j) => (j === i ? { ...r, [k]: v } : r)));

  const filled = rows.filter((r) => r.got !== '' && Number(r.total) > 0);
  const got = filled.reduce((s, r) => s + Math.min(Number(r.got), Number(r.total)), 0);
  const total = filled.reduce((s, r) => s + Number(r.total), 0);
  const pct = total ? (got / total) * 100 : 0;
  const g = gradeFor(pct);

  return (
    <div className="tool two">
      <div className="tool-inputs">
        <table className="marks">
          <thead><tr><th>Subject</th><th>Obtained</th><th>Total</th><th aria-label="Remove" /></tr></thead>
          <tbody>
            {rows.map((r, i) => {
              const p = r.got !== '' && r.total > 0 ? (Math.min(r.got, r.total) / r.total) * 100 : null;
              return (
                <tr key={i}>
                  <td><input aria-label="Subject" value={r.name} onChange={(e) => upd(i, 'name', e.target.value)} /></td>
                  <td><input aria-label={`${r.name} marks obtained`} type="number" min="0" inputMode="decimal" value={r.got} onChange={(e) => upd(i, 'got', e.target.value)} /></td>
                  <td><input aria-label={`${r.name} total marks`} type="number" min="1" inputMode="decimal" value={r.total} onChange={(e) => upd(i, 'total', e.target.value)} /></td>
                  <td>
                    {p !== null ? <span className="g-chip">{gradeFor(p).grade}</span> : null}
                    <button className="icon-btn sm" aria-label={`Remove ${r.name}`} onClick={() => setRows(rows.filter((_, j) => j !== i))}><Icon name="close" size={16} /></button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className="row">
          <button className="btn btn-ghost btn-sm" onClick={() => setRows([...rows, { name: 'New subject', got: '', total: 100 }])}><Icon name="plus" size={16} /> Add subject</button>
          <button className="btn-text sm" onClick={() => setRows(init)}>Reset</button>
        </div>
      </div>
      <div className="result">
        <p className="result-label">Overall result</p>
        <p className="result-big">{filled.length ? `${pct.toFixed(1)}%` : '—'}</p>
        <p className="result-sub">
          {filled.length ? <>Grade <b>{g.grade}</b> · {g.remark} · {got} / {total} marks</> : 'Enter marks to see the percentage and grade.'}
        </p>
        <div className="meters">
          {filled.map((r) => {
            const p = (Math.min(r.got, r.total) / r.total) * 100;
            return (
              <div className="meter" key={r.name}>
                <span>{r.name}</span>
                <span className="bar"><i style={{ width: `${p}%` }} className={p < 40 ? 'low' : ''} /></span>
                <span className="num">{Math.round(p)}%</span>
              </div>
            );
          })}
        </div>
        <p className="fine">Grading scale: {gradeScale.slice(0, -1).map((x) => `${x.grade} ${x.min}%+`).join(' · ')}</p>
      </div>
    </div>
  );
}
