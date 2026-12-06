/*
 * ─────────────────────────────────────────────────────────────
 *  ALL WEBSITE CONTENT LIVES HERE.
 *  Edit this one file to update text, fees, dates, contacts and photos.
 *
 *  Items marked SAMPLE are placeholders: replace them with real details.
 *
 *  PHOTOS live in /public/images/ as optimised WebP files in two sizes
 *  (name-800.webp and name-1400.webp). To add one, export both sizes and
 *  add an entry with `img: 'name'`.
 * ─────────────────────────────────────────────────────────────
 */

export const school = {
  name: 'Emans Educational System',
  short: 'Emans',
  tagline: 'Where curiosity grows into character.',
  intro:
    'A warm, ambitious school on Daska Road for families in Motra, Alo Mahar and nearby villages: Playgroup to Class 7, where every child is known by name.',
  session: '2026–27',
  classesLabel: 'PG to Class 7',
  area: 'Motra & Alo Mahar, Daska Road',
  // SAMPLE contact details: replace phone and WhatsApp with real numbers
  phone: '+92 3323438709',
  whatsapp: '+92 3323438709',
  email: 'mshamilkhan11@gmail.com',
  enquiryEmail: 'mshamilkhan11@gmail.com', // every website form is delivered here
  address: 'New Town Motra near Grand Marriage Hall',
  hours: 'Mon–Sat · 7:30 am – 1:30 pm',
  currency: 'Rs.',
  bookshop: 'Hassan Book Depot',
  facebook: 'https://www.facebook.com/emanseducationalsystem/',
  instagram: 'https://www.instagram.com/emans.educational.system/',
  instagramHandle: '@emans.educational.system',
  heroImage: 'autumn-welcome',
};

export const img = (name, size = 800) => `images/${name}-${size}.webp`;
export const srcSet = (name) => `images/${name}-800.webp 800w, images/${name}-1400.webp 1400w`;

export const stats = [
  { value: 'PG–7', label: 'Playgroup, KG1, KG2 and Classes 1 to 7' },
  { value: 'Rs. 1,800', label: 'Monthly fee, the same for every class' },
  { value: '10', label: 'Classes under one roof' },
  { value: 'Daska Rd', label: 'New Town Motra near Grand Marriage Hall' },
];

export const pillars = [
  { icon: 'spark', title: 'Curiosity first', text: 'Lessons start with questions. Children investigate, build and explain, from colour days to computer labs.' },
  { icon: 'heart', title: 'Character & faith', text: 'Honesty, kindness and responsibility are taught on purpose, alongside Quran and Islamiat.' },
  { icon: 'book', title: 'Strong foundations', text: 'Reading, mathematics, English and Urdu are built carefully, with regular checks so no one falls behind.' },
  { icon: 'globe', title: 'Learning by doing', text: 'Hands-on projects in science, geometry and computers make lessons stick, not just memorised.' },
];

export const programs = [
  {
    id: 'early', stage: 'Early Years', grades: 'PG · KG1 · KG2', ages: 'Ages 3 – 6',
    text: 'A joyful start: phonics, number sense, colours, rhymes and confidence in a safe, caring setting.',
    points: ['Phonics & early reading', 'Play-based learning & colour days', 'Small classes, caring teachers'],
    img: 'colour-day-surprise',
  },
  {
    id: 'primary', stage: 'Primary', grades: 'Class 1 – 5', ages: 'Ages 6 – 11',
    text: 'Fluent reading, solid arithmetic and the habit of asking why, with hands-on maths and science.',
    points: ['English, Urdu & Mathematics', 'Hands-on geometry & science', 'Quran & Islamiat'],
    img: 'geometry-challenge',
  },
  {
    id: 'middle', stage: 'Middle School', grades: 'Class 6 – 7', ages: 'Ages 11 – 13',
    text: 'Projects, experiments and computers. Students learn to plan, build and present their own work.',
    points: ['Science projects & young engineers', 'Computer lab: see how computers work', 'Leadership & monitors'],
    img: 'young-engineers',
  },
];

// Monthly tuition: the same for every class. No admission or transport charges are listed.
export const fees = {
  perStudent: 1800, // Rs. per student, per month
  levels: ['PG', 'KG1', 'KG2', 'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7'],
};

// Age on the cut-off date decides the class
export const admissionCutoff = { month: 3, day: 1, label: '1 April' }; // month is 0-based
export const ageBands = [
  { min: 2.5, max: 4, cls: 'PG' },
  { min: 4, max: 5, cls: 'KG1' },
  { min: 5, max: 6, cls: 'KG2' },
  { min: 6, max: 7, cls: 'Class 1' },
  { min: 7, max: 8, cls: 'Class 2' },
  { min: 8, max: 9, cls: 'Class 3' },
  { min: 9, max: 10, cls: 'Class 4' },
  { min: 10, max: 11, cls: 'Class 5' },
  { min: 11, max: 12, cls: 'Class 6' },
  { min: 12, max: 13, cls: 'Class 7' },
];

export const gradeScale = [
  { min: 90, grade: 'A+', remark: 'Outstanding' },
  { min: 80, grade: 'A', remark: 'Excellent' },
  { min: 70, grade: 'B', remark: 'Very good' },
  { min: 60, grade: 'C', remark: 'Good' },
  { min: 50, grade: 'D', remark: 'Satisfactory' },
  { min: 40, grade: 'E', remark: 'Needs support' },
  { min: 0, grade: 'F', remark: 'Not yet passed' },
];

export const defaultSubjects = ['English', 'Urdu', 'Mathematics', 'Science', 'Islamiat', 'Social Studies', 'Computer'];

export const minAttendance = 85; // percent required for exams

// SAMPLE timetables
export const bellTimes = ['7:45', '8:25', '9:05', '9:45', '10:15', '10:55', '11:35', '12:15'];
export const timetable = {
  'Early Years': {
    Mon: ['Circle time', 'Phonics', 'Numbers', 'Break', 'Art & craft', 'Story time', 'Outdoor play', 'Home time'],
    Tue: ['Circle time', 'Phonics', 'Shapes', 'Break', 'Rhymes', 'Urdu qaida', 'Sensory play', 'Home time'],
    Wed: ['Circle time', 'Phonics', 'Numbers', 'Break', 'Quran', 'Story time', 'Outdoor play', 'Home time'],
    Thu: ['Circle time', 'Phonics', 'Counting', 'Break', 'Art & craft', 'Urdu qaida', 'Show & tell', 'Home time'],
    Fri: ['Assembly', 'Phonics', 'Numbers', 'Break', 'Quran', 'Rhymes', 'Free play', 'Home time'],
    Sat: ['Circle time', 'Revision', 'Colours & shapes', 'Break', 'Activity', 'Story time', 'Home time', '—'],
  },
  Primary: {
    Mon: ['English', 'Mathematics', 'Urdu', 'Break', 'Science', 'Islamiat', 'Computer', 'Reading'],
    Tue: ['Mathematics', 'English', 'Science', 'Break', 'Urdu', 'Social Studies', 'Art', 'Quran'],
    Wed: ['English', 'Mathematics', 'Urdu', 'Break', 'Science', 'Islamiat', 'PE', 'Library'],
    Thu: ['Mathematics', 'English', 'Social Studies', 'Break', 'Urdu', 'Computer', 'Science', 'Quran'],
    Fri: ['Assembly', 'English', 'Mathematics', 'Break', 'Islamiat', 'Activity', 'Activity', '—'],
    Sat: ['Mathematics', 'English', 'Urdu', 'Break', 'Weekly test', 'Quran', '—', '—'],
  },
  'Middle School': {
    Mon: ['Mathematics', 'English', 'Science', 'Break', 'Urdu', 'History', 'Computer', 'Islamiat'],
    Tue: ['English', 'Mathematics', 'Science', 'Break', 'Geography', 'Urdu', 'PE', 'Quran'],
    Wed: ['Mathematics', 'Science', 'English', 'Break', 'Urdu', 'Computer', 'Art', 'Islamiat'],
    Thu: ['English', 'Mathematics', 'Science', 'Break', 'History', 'Urdu', 'Project work', 'Quran'],
    Fri: ['Assembly', 'Mathematics', 'English', 'Break', 'Science', 'Activity', 'Activity', '—'],
    Sat: ['Science', 'Mathematics', 'English', 'Break', 'Weekly test', 'Computer', '—', '—'],
  },
};

// SAMPLE academic calendar (YYYY-MM-DD)
export const events = [
  { date: '2026-12-11', title: 'Winter science fair', type: 'Event', note: 'Classes 4–7 · 10 am' },
  { date: '2026-12-16', title: 'Parent–teacher meeting', type: 'Meeting', note: 'All classes · 9 am – 12 pm' },
  { date: '2026-12-22', title: 'Winter break begins', type: 'Holiday', note: 'School reopens 2 January' },
  { date: '2027-01-02', title: 'School reopens', type: 'Academic', note: 'Regular timings' },
  { date: '2027-01-20', title: 'Sports week', type: 'Event', note: '20 – 24 January' },
  { date: '2027-02-05', title: 'Kashmir Day', type: 'Holiday', note: 'School closed' },
  { date: '2027-02-15', title: 'Mid-term examinations', type: 'Exam', note: '15 – 25 February' },
  { date: '2027-03-08', title: 'Mid-term results & PTM', type: 'Meeting', note: 'Report cards shared' },
  { date: '2027-03-23', title: 'Pakistan Day', type: 'Holiday', note: 'Assembly on 22 March' },
  { date: '2027-04-01', title: 'Admissions open for 2027–28', type: 'Academic', note: 'PG to Class 7 · apply online or at school' },
  { date: '2027-05-10', title: 'Final examinations', type: 'Exam', note: '10 – 24 May' },
  { date: '2027-06-05', title: 'Annual result day', type: 'Event', note: 'Prize distribution · 10 am' },
];

// SAMPLE notices
export const notices = [
  { date: '2026-12-04', cat: 'Academics', title: 'Mid-term syllabus shared', text: 'Class-wise syllabus for February mid-terms is available from class teachers and the school office.' },
  { date: '2026-12-02', cat: 'Admissions', title: 'Admissions open: PG to Class 7', text: 'Families in Motra, Alo Mahar and nearby villages can apply online or visit the school on Daska Road. Monthly fee Rs. 1,800.' },
  { date: '2026-11-28', cat: 'General', title: 'Uniforms & books', text: 'School uniforms and books for all classes are available at Hassan Book Depot.' },
  { date: '2026-11-25', cat: 'Events', title: 'Colour Day memories', text: 'Thank you, parents, for dressing our little stars so beautifully for Colour Day. Photos are on our Facebook page.' },
  { date: '2026-11-15', cat: 'Academics', title: 'Young engineers showcase', text: 'Class 6 and 7 students presented their bottle-rocket and physics projects. Well done to every team.' },
];

export const gallery = [
  { img: 'autumn-welcome', caption: 'Welcoming autumn at Emans' },
  { img: 'colour-day-friends', caption: 'Colour Day smiles' },
  { img: 'computer-lab', caption: 'How computers really work' },
  { img: 'colour-day-smile', caption: 'Our little stars on Colour Day' },
  { img: 'geometry-challenge', caption: 'Class 5 geometry challenge' },
  { img: 'colour-day-balloon', caption: 'Balloons and laughter' },
  { img: 'young-engineers', caption: 'Class 6–7 young engineers' },
  { img: 'colour-day-surprise', caption: 'Guess who?' },
];

export const admissionSteps = [
  { title: 'Enquire', text: 'Fill in the form below, call, or visit the school on Daska Road.' },
  { title: 'Campus visit', text: 'See the classrooms and meet the teachers with your child.' },
  { title: 'Assessment', text: 'A gentle, age-appropriate interaction or short test.' },
  { title: 'Confirmation', text: 'Submit documents and the first month’s fee to secure the seat.' },
];

export const documents = [
  'Birth certificate (B-form) copy',
  'Two recent passport-size photographs',
  'Parent / guardian CNIC copies',
  'Previous school report (Class 1 and above)',
];

export const faqs = [
  { q: 'Which classes do you offer?', a: 'We teach PG (Playgroup), KG1 and KG2, then Class 1 through Class 7.' },
  { q: 'What is the monthly fee?', a: 'Tuition is Rs. 1,800 per student per month, the same for every class. Use the fee calculator to see the total for your family.' },
  { q: 'Where is the school?', a: 'On Daska Road, close to Motra and Alo Mahar in Sialkot district, within easy reach of the surrounding villages.' },
  { q: 'Do you provide school transport?', a: 'No, the school does not offer a transport service. Parents arrange drop-off and pick-up themselves.' },
  { q: 'Where can I buy uniforms and books?', a: 'Uniforms and books for every class are available at Hassan Book Depot.' },
  { q: 'What is the medium of instruction?', a: 'English is the main language of instruction, with Urdu, Islamiat and Quran taught by dedicated teachers.' },
  { q: 'What is the attendance requirement?', a: `Students need at least ${minAttendance}% attendance to sit final examinations. Medical leave is considered with a certificate.` },
];

export const principal = {
  // SAMPLE message: replace with the principal's own words and name
  name: 'The Principal',
  role: 'Emans Educational System',
  message:
    'We believe every child carries a spark. Our work is to protect it, feed it and give it direction: through patient teaching, high expectations and a community where children feel safe enough to try. Thank you for considering Emans for your family.',
};
