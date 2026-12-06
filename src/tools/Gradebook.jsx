import { useState } from 'react';
import Icon from '../components/Icon';
import { gradeScale } from '../data/school';
import { useStored } from '../utils';
import { useRoster, RosterBar, copyText } from './Roster';

const gradeFor = (p) => gradeScale.find((g) => p >= g.min);
const ordinal = (n) => n + (['th', 'st', 'nd', 'rd'][(n % 100 > 10 && n % 100 < 14) ? 0 : n % 10] || 'th');

export default function Gradebook() {
  const [roster, setRoster] = useRoster();
  const [test, setTest] = useStored('t-test', { name: 'Mathematics monthly test', total: 50, marks: {} });
  const [sortBy, setSortBy] = useState('roll');
  const [copied, setCopied] = useState('');
  const total = Number(test.total) || 0;
  const setMark = (n, v) => setTest({ ...test, marks: { ...test.marks, [n]: v } });

  const rows = roster.names.map((name, i) => {
    const raw = test.marks[name];
    const has = raw !== undefined && raw !== '' && total > 0;
    const m = has ? Math.min(Number(raw), total) : null;
    return { name, roll: i + 1, m, pct: has ? (m / total) * 100 : null };
  });
  const scored = rows.filter((r) => r.pct !== null).sort((a, b) => b.m - a.m);
  scored.forEach((r, i) => { r.pos = i > 0 && scored[i - 1].m === r.m ? scored[i - 1].pos : i + 1; });
  const shown = sortBy === 'pos' ? [...scored, ...rows.filter((r) => r.pct === null)] : rows;

  const avg = scored.length ? scored.reduce((s, r) => s + r.pct, 0) / scored.length : 0;
  const passed = scored.filter((r) => r.pct >= 40).length;

  const table = [
    `${test.name} · ${roster.cls} · Total ${total}`,
    ['Roll', 'Name', 'Marks', '%', 'Grade', 'Position'].join('\t'),
    ...[...scored].sort((a, b) => a.roll - b.roll).map((r) => [r.roll, r.name, r.m, r.pct.toFixed(1), gradeFor(r.pct).grade, ordinal(r.pos)].join('\t')),
  ].join('\n');
  const toppers = scored.filter((r) => r.pos <= 3).map((r) => `${ordinal(r.pos)}: ${r.name} (${r.m}/${total})`).join('\n');
  const message = `${test.name} · ${roster.cls}\nClass average: ${avg.toFixed(1)}%\nPassed: ${passed} of ${scored.length}\n\nPositions\n${toppers}`;

  const doCopy = async (t, key) => { if (await copyText(t)) { setCopied(key); setTimeout(() => setCopied(''), 2000); } };

  return (
    <div className="tool">
      <RosterBar roster={roster} setRoster={setRoster} />
      <div className="grid2 test-meta">
        <label className="field"><span>Test name</span><input value={test.name} onChange={(e) => setTest({ ...test, name: e.target.value })} /></label>
        <label className="field"><span>Total marks</span><input type="number" min="1" inputMode="numeric" value={test.total} onChange={(e) => setTest({ ...test, total: e.target.value })} /></label>
      </div>
      <div className="gb-summary">
        <div><small>Class average</small><b>{scored.length ? `${avg.toFixed(1)}%` : '—'}</b></div>
        <div><small>Highest</small><b>{scored.length ? `${scored[0].m} / ${total}` : '—'}</b></div>
        <div><small>Passed (40%+)</small><b>{scored.length ? `${passed} of ${scored.length}` : '—'}</b></div>
        <div><small>Marks entered</small><b>{scored.length} / {rows.length}</b></div>
      </div>
      <div className="row gb-tools">
        <div className="seg" role="group" aria-label="Sort">
          <button className={sortBy === 'roll' ? 'on' : ''} aria-pressed={sortBy === 'roll'} onClick={() => setSortBy('roll')}>Roll order</button>
          <button className={sortBy === 'pos' ? 'on' : ''} aria-pressed={sortBy === 'pos'} onClick={() => setSortBy('pos')}>By position</button>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={() => doCopy(table, 'table')} disabled={!scored.length}><Icon name="copy" size={16} /> {copied === 'table' ? 'Copied' : 'Copy for Excel'}</button>
        <button className="btn btn-ghost btn-sm" onClick={() => doCopy(message, 'msg')} disabled={!scored.length}><Icon name="copy" size={16} /> {copied === 'msg' ? 'Copied' : 'Copy summary for WhatsApp'}</button>
      </div>
      <div className="scroll">
        <table className="gb">
          <thead><tr><th>Roll</th><th>Student</th><th>Marks</th><th className="num">%</th><th>Grade</th><th>Position</th></tr></thead>
          <tbody>
            {shown.map((r) => (
              <tr key={r.name} className={r.pos === 1 ? 'top' : ''}>
                <td className="num">{r.roll}</td>
                <td>{r.name}</td>
                <td><input aria-label={`Marks for ${r.name}`} type="number" min="0" max={total} inputMode="decimal" value={test.marks[r.name] ?? ''} onChange={(e) => setMark(r.name, e.target.value)} /></td>
                <td className="num">{r.pct !== null ? r.pct.toFixed(1) : '—'}</td>
                <td>{r.pct !== null ? <span className={`g-chip ${r.pct < 40 ? 'fail' : ''}`}>{gradeFor(r.pct).grade}</span> : ''}</td>
                <td>{r.pos ? <b className="pos">{ordinal(r.pos)}</b> : ''}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="row">
        <button className="btn-text sm" onClick={() => setTest({ ...test, marks: {} })}>Clear all marks</button>
      </div>
    </div>
  );
}
