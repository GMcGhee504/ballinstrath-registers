// Invented demo data. No real school, pupil or member of staff is represented.
// A seeded random generator keeps the demo identical every time it is reset.

import {
  AbsenceReason,
  BoardingType,
  Category,
  Department,
  Group,
  JUNIOR_YEARS,
  Pupil,
  SENIOR_YEARS,
  SchoolData,
  Staff,
  TransportKind,
  TransportOption,
  WEEKDAYS,
  Weekday,
} from './types';

export function slug(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Small deterministic random generator (mulberry32). */
export function makeRandom(seed: number) {
  let a = seed >>> 0;
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const pick = <T,>(items: readonly T[]): T => items[Math.floor(next() * items.length)];
  return { next, pick };
}

// The school's own home-time options, as supplied.
const TRANSPORT: [string, TransportKind][] = [
  ['PU 3.40pm', 'pickup'],
  ['PU 5pm', 'pickup'],
  ['PU Fixture/Event', 'pickup'],
  ['Early Pickup', 'pickup'],
  ['Late Pickup', 'pickup'],
  ['PDA Pickup', 'pickup'],
  ['Pool Pickup', 'pickup'],
  ['Bus - Arbroath', 'bus'],
  ['Bus - Deeside', 'bus'],
  ['Bus - Laurencekirk', 'bus'],
  ['Bus - North', 'bus'],
  ['Bus - South', 'bus'],
  ['D/O Stracathro', 'dropoff'],
  ['D/O Finavon', 'dropoff'],
  ['D/O Stonehaven', 'dropoff'],
  ['D/O Aberdeen', 'dropoff'],
  ['D/O Montrose', 'dropoff'],
  ['D/O Inverurie', 'dropoff'],
  ['D/O Dundee', 'dropoff'],
  ['Boarding', 'boarding'],
  ['Absent', 'absent'],
];

// The school's own absence reasons, mapped to Scottish attendance categories.
// "check" marks a mapping the school still needs to confirm.
const REASONS: [string, Category, boolean, string][] = [
  ['College', 'attendance', false, 'Learning elsewhere'],
  ['Field Trip', 'attendance', false, 'Filled in automatically from the event'],
  ['DofE', 'attendance', false, ''],
  ['Fixture', 'attendance', false, 'Could merge with External Fixture/Sports Trng'],
  ['External Fixture/Sports Trng', 'attendance', false, ''],
  ['Music Lesson', 'attendance', false, 'In school; information only'],
  ['LAMDA', 'attendance', false, 'In school; information only'],
  ['External Exam', 'attendance', false, ''],
  ['External PDA', 'attendance', false, 'Personal Development Afternoon'],
  ['Work Experience', 'attendance', false, ''],
  ['With Matron', 'attendance', false, 'In school; becomes Illness if sent home'],
  ['Study Leave', 'attendance', true, ''],
  ['WFH - authorised', 'authorised', true, 'Could count as attendance if work is set and checked'],
  ['Med Appt', 'authorised', false, 'Short appointments may count as attendance under the 2026 guidance'],
  ['Appntmnt', 'authorised', false, 'Could merge with Med Appt'],
  ['Illness (short)', 'authorised', false, ''],
  ['Illness (long)', 'authorised', false, ''],
  ['Bereavement', 'authorised', false, ''],
  ['Family Reason', 'authorised', false, ''],
  ['Parent Request', 'authorised', true, 'Depends on whether the Head agreed it'],
  ['Holiday', 'authorised', true, 'Unauthorised unless the Head agreed it'],
  ['Other', 'authorised', false, 'A note is required'],
  ['Weather', 'authorised', true, 'School open, but the pupil could not travel'],
  ['Unknown', 'unauthorised', false, 'Goes on the office list until a reason is found'],
  ['Snow Day', 'not-counted', false, 'School closed'],
  ['Leaver', 'not-a-mark', false, 'The pupil leaves the roll on their leaving date'],
];

const FIRST_NAMES = [
  'Isla', 'Freya', 'Ava', 'Olivia', 'Emily', 'Sophie', 'Grace', 'Millie', 'Ella', 'Eilidh',
  'Mairi', 'Rosie', 'Harriet', 'Lucy', 'Orla', 'Skye', 'Iona', 'Ruby', 'Amelia', 'Catriona',
  'Jack', 'Lewis', 'Harris', 'Finlay', 'Callum', 'Rory', 'Fraser', 'Angus', 'Euan', 'Hamish',
  'Archie', 'Oliver', 'Alfie', 'Murray', 'Ruaridh', 'Cameron', 'Struan', 'Theo', 'Max', 'Ewan',
];
const LAST_NAMES = [
  'Anderson', 'Baird', 'Buchanan', 'Cameron', 'Campbell', 'Christie', 'Crawford', 'Duncan',
  'Ferguson', 'Forbes', 'Fraser', 'Gordon', 'Graham', 'Grant', 'Hamilton', 'Hay', 'Innes',
  'Johnston', 'Keith', 'Kerr', 'Leslie', 'Lindsay', 'MacDonald', 'MacKay', 'MacLeod',
  'Mackenzie', 'Menzies', 'Munro', 'Murray', 'Ogilvie', 'Paterson', 'Ramsay', 'Reid',
  'Robertson', 'Ross', 'Scott', 'Sinclair', 'Stewart', 'Sutherland', 'Wallace',
];

interface StaffSeed {
  title: string;
  first: string;
  last: string;
  job: string;
  roles: Staff['roles'];
  depts: Staff['departmentIds'];
}

const STAFF: StaffSeed[] = [
  { title: 'Mrs', first: 'Fiona', last: 'Lennox', job: 'Head', roles: ['leader', 'admin'], depts: ['junior', 'senior'] },
  { title: 'Mr', first: 'Douglas', last: 'Rennie', job: 'Head of Junior School', roles: ['leader', 'teacher'], depts: ['junior'] },
  { title: 'Dr', first: 'Alison', last: 'Weir', job: 'Head of Senior School', roles: ['leader', 'teacher'], depts: ['senior'] },
  { title: 'Mrs', first: 'Karen', last: 'Mathieson', job: 'School Office', roles: ['office'], depts: ['junior', 'senior'] },
  { title: 'Ms', first: 'Lorna', last: 'Petrie', job: 'School Office', roles: ['office', 'admin'], depts: ['junior', 'senior'] },
  { title: 'Mr', first: 'Neil', last: 'Carnegie', job: 'Houseparent', roles: ['boarding'], depts: ['senior'] },
  { title: 'Mrs', first: 'Gillian', last: 'Carnegie', job: 'Matron', roles: ['boarding'], depts: ['junior', 'senior'] },
  { title: 'Miss', first: 'Hannah', last: 'Brodie', job: 'Junior School Teacher', roles: ['teacher'], depts: ['junior'] },
  { title: 'Mrs', first: 'Claire', last: 'Lumsden', job: 'Junior School Teacher', roles: ['teacher'], depts: ['junior'] },
  { title: 'Mr', first: 'Stuart', last: 'Fyfe', job: 'Junior School Teacher', roles: ['teacher'], depts: ['junior'] },
  { title: 'Mrs', first: 'Joanna', last: 'Tosh', job: 'Junior School Teacher', roles: ['teacher'], depts: ['junior'] },
  { title: 'Miss', first: 'Rachel', last: 'Durward', job: 'Junior School Teacher', roles: ['teacher'], depts: ['junior'] },
  { title: 'Mr', first: 'Graeme', last: 'Coutts', job: 'Junior School Teacher', roles: ['teacher'], depts: ['junior'] },
  { title: 'Mrs', first: 'Elaine', last: 'Smart', job: 'Junior School Teacher', roles: ['teacher'], depts: ['junior'] },
  { title: 'Mr', first: 'Craig', last: 'Milne', job: 'Teacher of Maths', roles: ['teacher'], depts: ['senior'] },
  { title: 'Ms', first: 'Kirsty', last: 'Lowson', job: 'Teacher of English', roles: ['teacher'], depts: ['senior'] },
  { title: 'Mr', first: 'Iain', last: 'Doig', job: 'Teacher of PE', roles: ['teacher'], depts: ['senior', 'junior'] },
  { title: 'Dr', first: 'Morag', last: 'Sturrock', job: 'Teacher of Biology', roles: ['teacher'], depts: ['senior'] },
  { title: 'Mrs', first: 'Sarah', last: 'Guthrie', job: 'Teacher of History', roles: ['teacher'], depts: ['senior'] },
  { title: 'Mr', first: 'Alan', last: 'Strachan', job: 'Director of Music', roles: ['teacher'], depts: ['senior', 'junior'] },
];

// Registration group sizes per year (invented, roughly a small independent school).
const CLASS_SIZE: Record<string, number> = {
  P1: 12, P2: 13, P3: 14, P4: 14, P5: 15, P6: 16, P7: 16,
  S1: 18, S2: 19, S3: 18, S4: 17, S5: 15, S6: 13,
};

export function buildSeed(): SchoolData {
  const rand = makeRandom(20261103);

  const departments: Department[] = [
    { id: 'junior', name: 'Junior School', years: JUNIOR_YEARS, amDeadline: '08:45', pmDeadline: '14:00' },
    { id: 'senior', name: 'Senior School', years: SENIOR_YEARS, amDeadline: '08:45', pmDeadline: '14:00' },
  ];

  const transport: TransportOption[] = TRANSPORT.map(([label, kind]) => ({ id: slug(label), label, kind }));
  const reasons: AbsenceReason[] = REASONS.map(([label, category, check, note]) => ({
    id: slug(label),
    label,
    category,
    check,
    note,
  }));

  const staff: Staff[] = STAFF.map((s) => ({
    id: slug(`${s.first} ${s.last}`),
    title: s.title,
    firstName: s.first,
    lastName: s.last,
    email: `${s.first[0].toLowerCase()}.${s.last.toLowerCase()}@ballinstrath.example`,
    roles: s.roles,
    departmentIds: s.depts,
    jobTitle: s.job,
  }));
  const staffId = (first: string, last: string) => slug(`${first} ${last}`);

  // Registers are not assigned to teachers: whoever is with the group takes it.
  const groups: Group[] = [...JUNIOR_YEARS, ...SENIOR_YEARS].map((year) => ({
    id: slug(year),
    name: year,
    kind: 'registration',
    departmentId: JUNIOR_YEARS.includes(year) ? 'junior' : 'senior',
    tutorIds: [],
    pupilIds: [],
  }));

  const dayOptions = transport.filter((t) => t.kind !== 'boarding' && t.kind !== 'absent');
  const usualOptions = dayOptions.filter((t) => !['early-pickup', 'pu-fixture-event', 'pda-pickup', 'pool-pickup'].includes(t.id));

  const pupils: Pupil[] = [];
  const usedNames = new Set<string>();
  for (const year of [...JUNIOR_YEARS, ...SENIOR_YEARS]) {
    const departmentId = JUNIOR_YEARS.includes(year) ? 'junior' : 'senior';
    for (let i = 0; i < CLASS_SIZE[year]; i++) {
      let firstName = '';
      let lastName = '';
      do {
        firstName = rand.pick(FIRST_NAMES);
        lastName = rand.pick(LAST_NAMES);
      } while (usedNames.has(`${firstName} ${lastName}`));
      usedNames.add(`${firstName} ${lastName}`);

      const main = rand.pick(usualOptions).id;
      const journey = Object.fromEntries(WEEKDAYS.map((d) => [d, main])) as Record<Weekday, string>;
      // Some pupils stay later on one day a week.
      if (rand.next() < 0.3) journey[rand.pick(WEEKDAYS)] = rand.next() < 0.5 ? 'pu-5pm' : 'late-pickup';

      pupils.push({
        id: `p${String(pupils.length + 1).padStart(3, '0')}`,
        firstName,
        lastName,
        year,
        departmentId,
        groupId: slug(year),
        boarding: 'none',
        journey,
        notes: '',
      });
    }
  }

  // 15 boarders from P6 upwards: full-time, weekly and flexi.
  const boardingPlan: BoardingType[] = [
    'full', 'full', 'full', 'full', 'full',
    'weekly', 'weekly', 'weekly', 'weekly', 'weekly', 'weekly',
    'flexi', 'flexi', 'flexi', 'flexi',
  ];
  const eligible = pupils.filter((p) => ['P6', 'P7', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6'].includes(p.year));
  const chosen = new Set<string>();
  for (const type of boardingPlan) {
    let p: Pupil;
    do p = rand.pick(eligible);
    while (chosen.has(p.id));
    chosen.add(p.id);
    p.boarding = type;
    if (type === 'full' || type === 'weekly') {
      for (const d of WEEKDAYS) p.journey[d] = 'boarding';
    } else {
      // Flexi boarders usually board Monday and Wednesday; they confirm each morning.
      p.journey.mon = 'boarding';
      p.journey.wed = 'boarding';
    }
  }

  // Cross-department activity groups.
  const pickSome = (count: number, from: Pupil[]) => {
    const ids = new Set<string>();
    while (ids.size < count) ids.add(rand.pick(from).id);
    return [...ids];
  };
  groups.push(
    {
      id: 'choir',
      name: 'Chamber Choir',
      kind: 'activity',
      departmentId: null,
      tutorIds: [staffId('Alan', 'Strachan')],
      pupilIds: pickSome(18, pupils.filter((p) => !['P1', 'P2', 'P3'].includes(p.year))),
    },
    {
      id: '1st-xi-hockey',
      name: '1st XI Hockey',
      kind: 'activity',
      departmentId: 'senior',
      tutorIds: [staffId('Iain', 'Doig')],
      pupilIds: pickSome(14, pupils.filter((p) => ['S3', 'S4', 'S5', 'S6'].includes(p.year))),
    },
  );

  return {
    version: 5,
    school: { name: 'Ballinstrath School', demo: true },
    settings: {
      escalateAt: '10:30',
      rollCallAt: '18:00',
      termStart: '2026-08-18',
      holidays: [{ name: 'October holiday', from: '2026-10-12', to: '2026-10-16' }],
      persistentBelow: 90,
    },
    departments,
    groups,
    pupils,
    staff,
    transport,
    reasons,
    marks: {},
    registers: {},
    contacts: [],
    changes: [],
    dayJourney: {},
    events: [],
    signOuts: [],
    rollCalls: [],
    sickBay: {},
    simulatedDates: [],
  };
}
