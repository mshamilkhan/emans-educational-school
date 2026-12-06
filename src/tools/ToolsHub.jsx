import Section from '../components/Section';
import Icon from '../components/Icon';
import FeeCalculator from './FeeCalculator';
import ClassFinder from './ClassFinder';
import GradeCalculator from './GradeCalculator';
import Timetable from './Timetable';
import Attendance from './Attendance';
import Gradebook from './Gradebook';
import Register from './Register';
import { useStored } from '../utils';

const parentTools = [
  { id: 'fees', label: 'Fee calculator', icon: 'calc', desc: 'Rs. 1,800 per student. See your family’s total.', C: FeeCalculator },
  { id: 'class', label: 'Class finder', icon: 'cake', desc: 'Find the right class from your child’s date of birth.', C: ClassFinder },
  { id: 'grades', label: 'Result calculator', icon: 'chart', desc: 'Turn marks into a percentage and grade.', C: GradeCalculator },
  { id: 'timetable', label: 'Timetable', icon: 'clock', desc: 'See the weekly class schedule by stage.', C: Timetable },
  { id: 'attendance', label: 'Attendance check', icon: 'check', desc: 'Track attendance against the exam requirement.', C: Attendance },
];

const teacherTools = [
  { id: 'gradebook', label: 'Class result sheet', icon: 'chart', desc: 'Enter test marks: get %, grades, positions and class average.', C: Gradebook },
  { id: 'register', label: 'Attendance register', icon: 'user', desc: 'Mark daily attendance and share a summary in one tap.', C: Register },
  { id: 'timetable', label: 'Timetable', icon: 'clock', desc: 'Check periods for any stage and day.', C: Timetable },
];

export default function ToolsHub() {
  const [who, setWho] = useStored('tool-who', 'parents');
  const tools = who === 'teachers' ? teacherTools : parentTools;
  const [picked, setPicked] = useStored('tool-picked', { parents: 'fees', teachers: 'gradebook' });
  const cur = picked[who];
  const setCur = (id) => setPicked({ ...picked, [who]: id });
  const t = tools.find((x) => x.id === cur) || tools[0];
  const onKey = (e) => {
    const i = tools.indexOf(t);
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); setCur(tools[(i + 1) % tools.length].id); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); setCur(tools[(i - 1 + tools.length) % tools.length].id); }
  };
  return (
    <Section
      id="tools"
      eyebrow="Tools"
      title="Helpful tools for parents and teachers"
      intro="Plan fees, check class placement and results, or run your classroom's results and attendance. Entries are remembered on this device."
    >
      <div className="who" role="group" aria-label="Tools for">
        <button className={who === 'parents' ? 'on' : ''} aria-pressed={who === 'parents'} onClick={() => setWho('parents')}>
          <Icon name="heart" size={18} /> For parents
        </button>
        <button className={who === 'teachers' ? 'on' : ''} aria-pressed={who === 'teachers'} onClick={() => setWho('teachers')}>
          <Icon name="book" size={18} /> For teachers
        </button>
      </div>
      <div className="tools">
        <div className="tool-tabs" role="tablist" aria-label={who === 'teachers' ? 'Teacher tools' : 'Parent tools'} onKeyDown={onKey}>
          {tools.map((x) => (
            <button
              key={x.id}
              role="tab"
              id={`tool-${x.id}`}
              aria-selected={cur === x.id}
              aria-controls="tool-panel"
              tabIndex={cur === x.id ? 0 : -1}
              className={`tool-tab ${cur === x.id ? 'on' : ''}`}
              onClick={() => setCur(x.id)}
            >
              <span className="tool-icon"><Icon name={x.icon} /></span>
              <span>
                <b>{x.label}</b>
                <small>{x.desc}</small>
              </span>
            </button>
          ))}
        </div>
        <div className="tool-panel" id="tool-panel" role="tabpanel" aria-labelledby={`tool-${t.id}`} key={t.id}>
          <t.C />
        </div>
      </div>
    </Section>
  );
}
