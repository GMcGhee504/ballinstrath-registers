// Core data model for the registration system.
// Kept free of any storage details so the same types work with the
// in-browser demo store now and a cloud database later.

export type DepartmentId = 'junior' | 'senior';
export type BoardingType = 'none' | 'weekly' | 'flexi' | 'full';
export type Role = 'teacher' | 'office' | 'boarding' | 'leader' | 'admin';
export const WEEKDAYS = ['mon', 'tue', 'wed', 'thu', 'fri'] as const;
export type Weekday = (typeof WEEKDAYS)[number];

/** How a mark or absence reason counts in Scottish attendance figures. */
export type Category =
  | 'attendance'
  | 'authorised'
  | 'unauthorised'
  | 'exclusion'
  | 'not-counted'
  | 'not-a-mark';

export interface Department {
  id: DepartmentId;
  name: string;
  years: string[];
  /** Register deadlines, 24-hour "HH:MM". */
  amDeadline: string;
  pmDeadline: string;
}

export interface Group {
  id: string;
  name: string;
  /** Registration groups hold pupils through Pupil.groupId; activity groups list pupils directly. */
  kind: 'registration' | 'activity';
  departmentId: DepartmentId | null;
  /** Leaders of activity groups. Registration groups have none: whoever is with the group takes the register. */
  tutorIds: string[];
  pupilIds: string[];
}

export interface Pupil {
  id: string;
  firstName: string;
  lastName: string;
  year: string;
  departmentId: DepartmentId;
  groupId: string;
  boarding: BoardingType;
  /** Usual journey home for each weekday: a TransportOption id. */
  journey: Record<Weekday, string>;
  notes: string;
}

export interface Staff {
  id: string;
  title: string;
  firstName: string;
  lastName: string;
  email: string;
  roles: Role[];
  departmentIds: DepartmentId[];
  jobTitle: string;
}

export type TransportKind = 'pickup' | 'bus' | 'dropoff' | 'boarding' | 'absent';

export interface TransportOption {
  id: string;
  label: string;
  kind: TransportKind;
}

export interface AbsenceReason {
  id: string;
  label: string;
  category: Category;
  /** True when the category is a best guess the school still needs to confirm. */
  check: boolean;
  note: string;
}

export type Session = 'am' | 'pm';
export type MarkValue = 'present' | 'late' | 'absent';

/** One pupil's mark for one session. Keyed by markKey(date, session, pupilId). */
export interface Mark {
  pupilId: string;
  date: string; // YYYY-MM-DD
  session: Session;
  value: MarkValue;
  /** AbsenceReason id, for absences. */
  reasonId: string | null;
  /** False while a reason given by a teacher waits for the office to check it. */
  reasonConfirmed: boolean;
  /** Where a teacher's reason came from, such as "Told by a classmate". */
  source: string;
  /** Arrival time for late marks, "HH:MM". */
  arrival: string;
  /** Marks entered by the office cannot be overwritten by teachers. */
  setByOffice: boolean;
  /** Set when the mark was filled in by an off-site event; removed with the event. */
  eventId?: string;
  updatedBy: string;
  updatedAt: string; // ISO timestamp
}

/** A submitted register. Keyed by registerKey(date, session, groupId). */
export interface RegisterRecord {
  groupId: string;
  date: string;
  session: Session;
  submittedBy: string;
  submittedAt: string;
}

export type ContactOutcome = 'reached' | 'no-answer' | 'left-message';

export interface ContactAttempt {
  id: string;
  pupilId: string;
  date: string;
  at: string;
  by: string;
  outcome: ContactOutcome;
  note: string;
}

/** Every change to a mark, kept for the audit trail. */
export interface ChangeEntry {
  at: string;
  by: string;
  pupilId: string;
  date: string;
  session: Session;
  from: string;
  to: string;
}

/** A journey home for one day that differs from the pupil's usual week. */
export interface DayJourney {
  transportId: string;
  by: string;
  at: string;
}

export type EventKind = 'fixture' | 'trip' | 'music' | 'exam' | 'other';

/** Something on a pupil's day beyond normal lessons: a fixture, music lesson, trip or exam. */
export interface SchoolEvent {
  id: string;
  title: string;
  kind: EventKind;
  date: string;
  start: string; // "HH:MM": when it starts, or when pupils leave
  end: string;
  /** Off-site events fill the registers they cover, so teachers do not mark pupils absent. */
  offSite: boolean;
  /** The absence reason used on those registers (an attendance reason such as Fixture). */
  reasonId: string | null;
  /** Pupils are collected from the event: their journey home becomes "PU Fixture/Event". */
  collectedFromEvent: boolean;
  pupilIds: string[];
  createdBy: string;
}

/** A boarder signed out of the castle or grounds. */
export interface SignOut {
  id: string;
  pupilId: string;
  date: string;
  out: string; // "HH:MM"
  backBy: string;
  destination: string;
  returned: string | null;
  by: string;
}

export type RollCallKind = 'evening' | 'fire';

/** A roll call: who was expected when it started, and who has been found. */
export interface RollCall {
  id: string;
  kind: RollCallKind;
  date: string;
  startedAt: string; // "HH:MM"
  finishedAt: string | null;
  by: string;
  expected: { pupilId: string; note: string }[];
  found: string[];
}

export interface SchoolSettings {
  /** If home has not been reached by this time, the absence is escalated. */
  escalateAt: string;
  /** Usual time of the evening roll call in the castle. */
  rollCallAt: string;
  /** First day of the current term, for "this term" reports. */
  termStart: string;
  /** School holidays inside the term, left out of attendance figures. */
  holidays: { name: string; from: string; to: string }[];
  /** Attendance below this percentage counts as persistent absence. */
  persistentBelow: number;
}

export interface SchoolData {
  version: 5;
  school: { name: string; demo: boolean };
  settings: SchoolSettings;
  departments: Department[];
  groups: Group[];
  pupils: Pupil[];
  staff: Staff[];
  transport: TransportOption[];
  reasons: AbsenceReason[];
  marks: Record<string, Mark>;
  registers: Record<string, RegisterRecord>;
  contacts: ContactAttempt[];
  changes: ChangeEntry[];
  /** Journeys home changed for one day (including flexi boarders staying), keyed by `${date}|${pupilId}`. */
  dayJourney: Record<string, DayJourney>;
  events: SchoolEvent[];
  signOuts: SignOut[];
  rollCalls: RollCall[];
  /** Boarders in the sick bay, keyed by `${date}|${pupilId}`. */
  sickBay: Record<string, { by: string; at: string }>;
  /** Dates the demo has already filled with sample activity. */
  simulatedDates: string[];
}

export const CONTACT_LABELS: Record<ContactOutcome, string> = {
  reached: 'Spoke to parent',
  'no-answer': 'No answer',
  'left-message': 'Left a message',
};

export const CATEGORY_LABELS: Record<Category, string> = {
  attendance: 'Attendance',
  authorised: 'Authorised absence',
  unauthorised: 'Unauthorised absence',
  exclusion: 'Exclusion',
  'not-counted': 'Not counted',
  'not-a-mark': 'Not a mark',
};

export const BOARDING_LABELS: Record<BoardingType, string> = {
  none: 'Day pupil',
  weekly: 'Weekly boarder',
  flexi: 'Flexi boarder',
  full: 'Full-time boarder',
};

export const ROLE_LABELS: Record<Role, string> = {
  teacher: 'Teacher',
  office: 'Office',
  boarding: 'Boarding',
  leader: 'Senior leader',
  admin: 'Administrator',
};

export const TRANSPORT_KIND_LABELS: Record<TransportKind, string> = {
  pickup: 'Pickups',
  bus: 'School buses',
  dropoff: 'Drop-offs',
  boarding: 'Boarding',
  absent: 'Absent',
};

export const JUNIOR_YEARS = ['P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7'];
export const SENIOR_YEARS = ['S1', 'S2', 'S3', 'S4', 'S5', 'S6'];

export function departmentForYear(year: string): DepartmentId | null {
  if (JUNIOR_YEARS.includes(year)) return 'junior';
  if (SENIOR_YEARS.includes(year)) return 'senior';
  return null;
}

export function fullName(p: { firstName: string; lastName: string }): string {
  return `${p.firstName} ${p.lastName}`;
}
