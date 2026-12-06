import { useState } from 'react';
import Icon from '../components/Icon';
import { useStored, fmtDate } from '../utils';
import { useRoster, RosterBar, copyText } from './Roster';

const localISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const STATES = [
  { k: 'P', label: 'Present' },
  { k: 'A', label: 'Absent' },
  { k: 'L', label: 'Leave' },
];

export default function Register() {
  const [roster, setRoster] = useRoster();
  const [date, setDate] = useState(localISO());
  const [book, setBook] = useStored('t-register', {});
  const [copied, setCopied] = useState(false);
  const key = `${roster.cls}|${date}`;
  const day = book[key] || {};
  const mark = (n, v) => setBook({ ...book, [key]: { ...day, [n]: v } });
  const allPresent = () => setBook({ ...book, [key]: Object.fromEntries(roster.names.map((n) => [n, 'P'])) });

  const count = (s) => roster.names.filter((n) => day[n] === s).length;
  const unmarked = roster.names.filter((n) => !day[n]).length;
  const absent = roster.names.filter((n) => day[n] === 'A');
  const leave = roster.names.filter((n) => day[n] === 'L');
  const summary = [
    `Attendance · ${roster.cls} · ${fmtDate(date, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}`,
    `Present: ${count('P')} of ${roster.names.length}`,
    absent.length ? `Absent: ${absent.join(', ')}` : 'Absent: none',
    leave.length ? `Leave: ${leave.join(', ')}` : null,
  ].filter(Boolean).join('\n');

  return (
    <div className="tool">
      <RosterBar roster={roster} setRoster={setRoster} />
      <div className="row reg-head">
        <label className="field inline"><span>Date</span><input type="date" value={date} onChange={(e) => setDate(e.target.value || localISO())} /></label>
        <button className="btn btn-ghost btn-sm" onClick={allPresent}><Icon name="check" size={16} /> Mark all present</button>
        <button className="btn btn-ghost btn-sm" onClick={async () => { if (await copyText(summary)) { setCopied(true); setTimeout(() => setCopied(false), 2000); } }}>
          <Icon name="copy" size={16} /> {copied ? 'Copied' : 'Copy summary'}
        </button>
      </div>
      <div className="gb-summary">
        <div><small>Present</small><b className="c-good">{count('P')}</b></div>
        <div><small>Absent</small><b className="c-bad">{count('A')}</b></div>
        <div><small>Leave</small><b className="c-warn">{count('L')}</b></div>
        <div><small>Not marked</small><b>{unmarked}</b></div>
      </div>
      <ul className="reg">
        {roster.names.map((n, i) => (
          <li key={n}>
            <span className="reg-roll">{i + 1}</span>
            <span className="reg-name">{n}</span>
            <span className="reg-btns" role="group" aria-label={`Attendance for ${n}`}>
              {STATES.map((s) => (
                <button key={s.k} className={`rb rb-${s.k} ${day[n] === s.k ? 'on' : ''}`} aria-pressed={day[n] === s.k} aria-label={`${s.label}: ${n}`} onClick={() => mark(n, s.k)}>
                  {s.k}
                </button>
              ))}
            </span>
          </li>
        ))}
      </ul>
      <p className="fine">Registers are saved on this device, by class and date. Use “Copy summary” to share the day’s attendance with the office or parents’ group.</p>
    </div>
  );
}
