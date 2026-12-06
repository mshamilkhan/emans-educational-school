import { useMemo, useState } from 'react';
import Section from './Section';
import Icon from './Icon';
import { events, notices } from '../data/school';
import { fmtDate, parseDate, today } from '../utils';

const types = ['All', ...new Set(events.map((e) => e.type))];
const cats = ['All', ...new Set(notices.map((n) => n.cat))];
const WEEK = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

function MonthGrid({ month, onPrev, onNext, marked }) {
  const y = month.getFullYear();
  const m = month.getMonth();
  const first = (new Date(y, m, 1).getDay() + 6) % 7;
  const days = new Date(y, m + 1, 0).getDate();
  const t = today();
  const cells = [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  return (
    <div className="cal">
      <div className="cal-head">
        <button className="icon-btn" onClick={onPrev} aria-label="Previous month"><Icon name="left" /></button>
        <b>{month.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</b>
        <button className="icon-btn" onClick={onNext} aria-label="Next month"><Icon name="right" /></button>
      </div>
      <div className="cal-grid">
        {WEEK.map((d) => <span key={d} className="cal-wd">{d}</span>)}
        {cells.map((d, i) => {
          if (!d) return <span key={i} />;
          const ev = marked[d];
          const isToday = t.getFullYear() === y && t.getMonth() === m && t.getDate() === d;
          return (
            <span key={i} className={`cal-d ${ev ? 'has t-' + ev.type.toLowerCase() : ''} ${isToday ? 'today' : ''}`} title={ev?.title}>
              {d}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export default function News() {
  const t = today();
  const [type, setType] = useState('All');
  const [month, setMonth] = useState(new Date(t.getFullYear(), t.getMonth(), 1));
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');

  const monthEvents = events.filter((e) => {
    const d = parseDate(e.date);
    return d.getFullYear() === month.getFullYear() && d.getMonth() === month.getMonth();
  });
  const marked = Object.fromEntries(monthEvents.map((e) => [parseDate(e.date).getDate(), e]));
  const upcoming = events.filter((e) => parseDate(e.date) >= t && (type === 'All' || e.type === type));

  const shown = useMemo(
    () =>
      notices.filter(
        (n) => (cat === 'All' || n.cat === cat) && (n.title + ' ' + n.text).toLowerCase().includes(q.toLowerCase())
      ),
    [cat, q]
  );

  return (
    <Section
      id="news"
      eyebrow="News & events"
      title="Always know what's happening at school"
      intro="The academic calendar and official notices in one place, so no date or announcement slips by."
    >
      <div className="news">
        <div className="panel">
          <div className="panel-head">
            <h3><Icon name="calendar" /> Academic calendar</h3>
          </div>
          <MonthGrid
            month={month}
            marked={marked}
            onPrev={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}
            onNext={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}
          />
          <div className="chips" role="group" aria-label="Filter events">
            {types.map((x) => (
              <button key={x} className={`chip ${type === x ? 'on' : ''}`} onClick={() => setType(x)} aria-pressed={type === x}>{x}</button>
            ))}
          </div>
          <ul className="ev-list">
            {upcoming.length === 0 && <li className="empty">No upcoming {type.toLowerCase()} dates.</li>}
            {upcoming.slice(0, 6).map((e) => (
              <li key={e.date + e.title}>
                <span className="ev-date">
                  <b>{fmtDate(e.date, { day: 'numeric' })}</b>
                  {fmtDate(e.date, { month: 'short' })}
                </span>
                <span className="ev-body">
                  <b>{e.title}</b>
                  <small>{e.note}</small>
                </span>
                <span className={`tag t-${e.type.toLowerCase()}`}>{e.type}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="panel">
          <div className="panel-head">
            <h3><Icon name="bell" /> Notice board</h3>
          </div>
          <label className="search">
            <Icon name="search" size={18} />
            <input type="search" placeholder="Search notices" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search notices" />
          </label>
          <div className="chips" role="group" aria-label="Filter notices">
            {cats.map((x) => (
              <button key={x} className={`chip ${cat === x ? 'on' : ''}`} onClick={() => setCat(x)} aria-pressed={cat === x}>{x}</button>
            ))}
          </div>
          <ul className="notices">
            {shown.length === 0 && <li className="empty">No notices match “{q}”.</li>}
            {shown.map((n) => (
              <li key={n.title}>
                <div className="n-meta">
                  <span className="tag">{n.cat}</span>
                  <time>{fmtDate(n.date)}</time>
                </div>
                <b>{n.title}</b>
                <p>{n.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
