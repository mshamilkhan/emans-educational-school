import { minAttendance } from '../data/school';
import { useStored } from '../utils';

export default function Attendance() {
  const [v, setV] = useStored('att', { held: 90, absent: 6, left: 60 });
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value === '' ? '' : Math.max(0, Number(e.target.value)) });
  const held = Number(v.held) || 0;
  const absent = Math.min(Number(v.absent) || 0, held);
  const left = Number(v.left) || 0;
  const pct = held ? ((held - absent) / held) * 100 : 0;
  const totalYear = held + left;
  const maxAbsent = Math.floor(totalYear * (1 - minAttendance / 100));
  const canMiss = maxAbsent - absent;
  const ok = pct >= minAttendance;
  const status = !held ? '' : canMiss < 0 ? 'risk' : ok && canMiss > 3 ? 'good' : 'watch';

  return (
    <div className="tool two">
      <div className="tool-inputs">
        <label className="field"><span>School days held so far</span><input type="number" min="0" inputMode="numeric" value={v.held} onChange={set('held')} /></label>
        <label className="field"><span>Days absent</span><input type="number" min="0" inputMode="numeric" value={v.absent} onChange={set('absent')} /></label>
        <label className="field"><span>School days remaining this year</span><input type="number" min="0" inputMode="numeric" value={v.left} onChange={set('left')} /></label>
        <p className="fine">Students need at least {minAttendance}% attendance across the year to sit final examinations.</p>
      </div>
      <div className={`result st-${status}`}>
        <p className="result-label">Attendance so far</p>
        <p className="result-big">{held ? `${pct.toFixed(1)}%` : '—'}</p>
        <div className="bar big" aria-hidden="true">
          <i style={{ width: `${pct}%` }} className={ok ? '' : 'low'} />
          <b style={{ left: `${minAttendance}%` }} />
        </div>
        {held > 0 && (
          <p className="result-sub">
            {canMiss >= 0
              ? <>Your child can miss up to <b>{canMiss} more day{canMiss === 1 ? '' : 's'}</b> this year and still meet {minAttendance}%.</>
              : <>Your child has missed <b>{-canMiss} day{canMiss === -1 ? '' : 's'}</b> more than the year allows. Please speak to the class teacher about medical leave.</>}
          </p>
        )}
        <span className={`status ${status}`}>{{ good: 'On track', watch: 'Keep an eye on it', risk: 'Below requirement', '': 'Enter days' }[status]}</span>
      </div>
    </div>
  );
}
