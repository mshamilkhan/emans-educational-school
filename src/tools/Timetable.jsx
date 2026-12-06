import { bellTimes, timetable } from '../data/school';
import { useStored } from '../utils';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function Timetable() {
  const stages = Object.keys(timetable);
  const now = new Date();
  const todayKey = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][now.getDay()];
  const [stage, setStage] = useStored('tt-stage', stages[1]);
  const [day, setDay] = useStored('tt-day', DAYS.includes(todayKey) ? todayKey : 'Mon');
  const mins = now.getHours() * 60 + now.getMinutes();
  const toMin = (t) => { const [h, m] = t.split(':').map(Number); return (h < 7 ? h + 12 : h) * 60 + m; };
  const curIdx = day === todayKey ? bellTimes.findIndex((t, i) => mins >= toMin(t) && (i === bellTimes.length - 1 ? mins < toMin(t) + 40 : mins < toMin(bellTimes[i + 1]))) : -1;
  const plan = timetable[stage]?.[day] || [];

  return (
    <div className="tool">
      <div className="tt-controls">
        <div className="seg" role="group" aria-label="Stage">
          {stages.map((s) => <button key={s} className={stage === s ? 'on' : ''} aria-pressed={stage === s} onClick={() => setStage(s)}>{s}</button>)}
        </div>
        <div className="seg" role="group" aria-label="Day">
          {DAYS.map((d) => <button key={d} className={day === d ? 'on' : ''} aria-pressed={day === d} onClick={() => setDay(d)}>{d}{d === todayKey ? ' ·' : ''}</button>)}
        </div>
      </div>
      <ol className="tt">
        {plan.map((p, i) => (
          <li key={i} className={`${p === 'Break' ? 'brk' : ''} ${i === curIdx ? 'now' : ''}`}>
            <time>{bellTimes[i]}</time>
            <span>{p}</span>
            {i === curIdx && <em>Now</em>}
          </li>
        ))}
      </ol>
      <p className="fine">Sample timetable. Each period is 40 minutes.</p>
    </div>
  );
}
