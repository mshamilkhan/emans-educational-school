import { useState } from 'react';
import { fees } from '../data/school';
import { useStored } from '../utils';

const sample = ['Ali Raza', 'Fatima Noor', 'Hamza Ahmed', 'Ayesha Khan', 'Usman Tariq', 'Zainab Ali', 'Abdullah Butt', 'Maryam Iqbal'];

// Class list shared by the teacher tools, saved on this device
export function useRoster() {
  const [roster, setRoster] = useStored('t-roster', { cls: 'Class 3', names: sample });
  return [roster, setRoster];
}

export function RosterBar({ roster, setRoster }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState('');
  const open = () => { setText(roster.names.join('\n')); setEditing(true); };
  const save = () => {
    const names = text.split('\n').map((n) => n.trim()).filter(Boolean);
    setRoster({ ...roster, names });
    setEditing(false);
  };
  return (
    <div className="roster">
      <div className="roster-row">
        <label className="field inline"><span>Class</span>
          <select value={roster.cls} onChange={(e) => setRoster({ ...roster, cls: e.target.value })}>
            {fees.levels.map((l) => <option key={l}>{l}</option>)}
          </select>
        </label>
        <span className="roster-count">{roster.names.length} students</span>
        <button type="button" className="btn btn-ghost btn-sm" onClick={editing ? save : open}>
          {editing ? 'Save class list' : 'Edit class list'}
        </button>
      </div>
      {editing && (
        <label className="field">
          <span>Student names, one per line (paste from a register or Excel)</span>
          <textarea rows="8" value={text} onChange={(e) => setText(e.target.value)} />
        </label>
      )}
    </div>
  );
}

export async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true; } catch { return false; }
}
