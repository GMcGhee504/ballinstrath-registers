// Attendance reports. Counted in half-day sessions, as Scottish attendance figures are.
//
// In the demo, school days before the first day the demo was opened are filled with
// generated history (never stored), so reports show a realistic term from the start.

import { makeRandom } from './seed';
import { GRACE_MINUTES, addMinutes, deadlineFor, isoDate, markCategory, markKey, registerKey, registrationGroups, schoolDaysBetween, weekdayOf } from './registers';
import { Category, DepartmentId, Pupil, SchoolData, Session, Weekday } from './types';

export interface MarkLike {
  value: 'present' | 'late' | 'absent';
  reasonId: string | null;
  reasonConfirmed: boolean;
  arrival: string;
}

/* ---------------- Days ---------------- */

export function isHoliday(data: SchoolData, date: string): boolean {
  return data.settings.holidays.some((h) => date >= h.from && date <= h.to);
}

/** School days in the range, leaving out weekends and holidays. */
export function schoolDays(data: SchoolData, from: string, to: string): string[] {
  return schoolDaysBetween(from, to).filter((d) => !isHoliday(data, d));
}

/** The first real day of the demo: generated history covers the days before it. */
function demoStart(data: SchoolData): string | null {
  if (!data.school.demo) return null;
  const dates = data.simulatedDates.map((s) => s.slice(0, 10)).sort();
  return dates[0] ?? null;
}

/* ---------------- Generated history (demo only) ---------------- */

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0;
  return h;
}

/** Every pupil gets a fixed pattern: most attend well, a few are often absent or often late. */
function profile(pupil: Pupil): { absence: number; late: number; longIllness: boolean } {
  const r = makeRandom(hash(`profile-${pupil.id}`)).next();
  if (r < 0.04) return { absence: 0.15, late: 0.03, longIllness: true }; // persistent absence
  if (r < 0.09) return { absence: 0.08, late: 0.04, longIllness: false };
  if (r < 0.14) return { absence: 0.03, late: 0.2, longIllness: false }; // often late
  return { absence: 0.028, late: 0.015, longIllness: false };
}

const DAY_FACTOR: Record<Weekday, number> = { mon: 1.45, tue: 0.9, wed: 0.85, thu: 0.9, fri: 1.2 };

function generatedMark(pupil: Pupil, date: string, session: Session): MarkLike {
  const p = profile(pupil);
  const day = makeRandom(hash(`${pupil.id}|${date}`));
  const weekday = weekdayOf(date) ?? 'wed';
  const absentToday = day.next() < p.absence * DAY_FACTOR[weekday];
  const halfDay = day.next() < 0.2; // an appointment: morning only
  const reasonRoll = day.next();
  if (absentToday && (!halfDay || session === 'am')) {
    let reasonId: string;
    if (halfDay) reasonId = reasonRoll < 0.7 ? 'med-appt' : 'appntmnt';
    else if (p.longIllness && reasonRoll < 0.5) reasonId = 'illness-long';
    else if (reasonRoll < 0.62) reasonId = 'illness-short';
    else if (reasonRoll < 0.74) reasonId = 'family-reason';
    else if (reasonRoll < 0.82) reasonId = 'unknown';
    else if (reasonRoll < 0.88) reasonId = 'holiday';
    else if (reasonRoll < 0.93) reasonId = 'parent-request';
    else reasonId = 'bereavement';
    return { value: 'absent', reasonId, reasonConfirmed: true, arrival: '' };
  }
  const s = makeRandom(hash(`${pupil.id}|${date}|${session}`));
  if (session === 'am' && s.next() < p.late) {
    return { value: 'late', reasonId: null, reasonConfirmed: true, arrival: addMinutes('08:45', 3 + Math.floor(s.next() * 25)) };
  }
  return { value: 'present', reasonId: null, reasonConfirmed: true, arrival: '' };
}

/* ---------------- Reading marks ---------------- */

export interface Filter {
  from: string;
  to: string;
  departmentId: DepartmentId | 'all';
}

export function pupilsFor(data: SchoolData, filter: Filter): Pupil[] {
  return data.pupils.filter((p) => filter.departmentId === 'all' || p.departmentId === filter.departmentId);
}

/** Calls fn for every recorded session mark in the range: stored marks, plus generated history in the demo. */
export function forEachMark(
  data: SchoolData,
  pupils: Pupil[],
  from: string,
  to: string,
  fn: (pupil: Pupil, date: string, session: Session, mark: MarkLike) => void,
): void {
  const start = demoStart(data);
  const today = isoDate(new Date());
  for (const date of schoolDays(data, from, to)) {
    if (date > today) break;
    const generated = start !== null && date < start;
    for (const pupil of pupils) {
      for (const session of ['am', 'pm'] as Session[]) {
        if (generated) fn(pupil, date, session, generatedMark(pupil, date, session));
        else {
          const m = data.marks[markKey(date, session, pupil.id)];
          if (m) fn(pupil, date, session, m);
        }
      }
    }
  }
}

/* ---------------- Per pupil ---------------- */

export interface PupilStats {
  pupil: Pupil;
  possible: number;
  attended: number;
  authorised: number;
  unauthorised: number;
  exclusion: number;
  late: number;
}

export const percent = (part: number, whole: number) => (whole ? (part / whole) * 100 : 0);

export function pupilStats(data: SchoolData, filter: Filter, pupils = pupilsFor(data, filter)): PupilStats[] {
  const map = new Map<string, PupilStats>(pupils.map((p) => [p.id, { pupil: p, possible: 0, attended: 0, authorised: 0, unauthorised: 0, exclusion: 0, late: 0 }]));
  forEachMark(data, pupils, filter.from, filter.to, (pupil, _d, _s, mark) => {
    const s = map.get(pupil.id)!;
    const cat = markCategory(data, mark);
    if (cat === 'not-counted' || cat === 'not-a-mark') return;
    s.possible++;
    if (mark.value === 'late') s.late++;
    if (cat === 'attendance') s.attended++;
    else if (cat === 'authorised') s.authorised++;
    else if (cat === 'exclusion') s.exclusion++;
    else s.unauthorised++;
  });
  return [...map.values()];
}

export interface Totals {
  pupils: number;
  possible: number;
  attended: number;
  authorised: number;
  unauthorised: number;
  exclusion: number;
  late: number;
  attendancePct: number;
  persistent: number;
}

export function totals(data: SchoolData, stats: PupilStats[]): Totals {
  const t = stats.reduce(
    (acc, s) => ({
      ...acc,
      possible: acc.possible + s.possible,
      attended: acc.attended + s.attended,
      authorised: acc.authorised + s.authorised,
      unauthorised: acc.unauthorised + s.unauthorised,
      exclusion: acc.exclusion + s.exclusion,
      late: acc.late + s.late,
    }),
    { pupils: stats.length, possible: 0, attended: 0, authorised: 0, unauthorised: 0, exclusion: 0, late: 0, attendancePct: 0, persistent: 0 },
  );
  t.attendancePct = percent(t.attended, t.possible);
  t.persistent = persistentAbsence(data, stats).length;
  return t;
}

/** Pupils below the persistent absence level, lowest attendance first. Needs at least a week of sessions. */
export function persistentAbsence(data: SchoolData, stats: PupilStats[]): PupilStats[] {
  return stats
    .filter((s) => s.possible >= 10 && percent(s.attended, s.possible) < data.settings.persistentBelow)
    .sort((a, b) => percent(a.attended, a.possible) - percent(b.attended, b.possible));
}

export function frequentLates(stats: PupilStats[], limit = 10): PupilStats[] {
  return stats.filter((s) => s.late > 0).sort((a, b) => b.late - a.late || a.pupil.lastName.localeCompare(b.pupil.lastName)).slice(0, limit);
}

/* ---------------- Across the school ---------------- */

export interface WeekPoint {
  week: string; // Monday's date
  attendancePct: number;
  possible: number;
}

export function mondayOf(date: string): string {
  const d = new Date(`${date}T12:00:00`);
  const day = d.getDay() || 7;
  d.setDate(d.getDate() - (day - 1));
  return isoDate(d);
}

export function weeklyAttendance(data: SchoolData, filter: Filter): WeekPoint[] {
  const weeks = new Map<string, { possible: number; attended: number }>();
  forEachMark(data, pupilsFor(data, filter), filter.from, filter.to, (_p, date, _s, mark) => {
    const cat = markCategory(data, mark);
    if (cat === 'not-counted' || cat === 'not-a-mark') return;
    const w = mondayOf(date);
    const entry = weeks.get(w) ?? { possible: 0, attended: 0 };
    entry.possible++;
    if (cat === 'attendance') entry.attended++;
    weeks.set(w, entry);
  });
  return [...weeks.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([week, v]) => ({ week, possible: v.possible, attendancePct: percent(v.attended, v.possible) }));
}

export function absenceByWeekday(data: SchoolData, filter: Filter): { day: Weekday; absencePct: number; possible: number }[] {
  const days = new Map<Weekday, { possible: number; absent: number }>();
  forEachMark(data, pupilsFor(data, filter), filter.from, filter.to, (_p, date, _s, mark) => {
    const cat = markCategory(data, mark);
    if (cat === 'not-counted' || cat === 'not-a-mark') return;
    const d = weekdayOf(date)!;
    const entry = days.get(d) ?? { possible: 0, absent: 0 };
    entry.possible++;
    if (cat !== 'attendance') entry.absent++;
    days.set(d, entry);
  });
  return (['mon', 'tue', 'wed', 'thu', 'fri'] as Weekday[]).map((day) => {
    const v = days.get(day) ?? { possible: 0, absent: 0 };
    return { day, possible: v.possible, absencePct: percent(v.absent, v.possible) };
  });
}

export function byYear(data: SchoolData, stats: PupilStats[]): { year: string; pupils: number; attendancePct: number }[] {
  const years = data.departments.flatMap((d) => d.years);
  return years
    .map((year) => {
      const s = stats.filter((x) => x.pupil.year === year);
      const possible = s.reduce((n, x) => n + x.possible, 0);
      const attended = s.reduce((n, x) => n + x.attended, 0);
      return { year, pupils: s.length, attendancePct: percent(attended, possible) };
    })
    .filter((y) => y.pupils > 0);
}

/** Absent sessions by reason, most common first. "No reason yet" collects unexplained absences. */
export function reasonsBreakdown(data: SchoolData, filter: Filter): { reasonId: string; label: string; category: Category | 'pending'; sessions: number }[] {
  const counts = new Map<string, number>();
  forEachMark(data, pupilsFor(data, filter), filter.from, filter.to, (_p, _d, _s, mark) => {
    if (mark.value !== 'absent') return;
    const key = mark.reasonId && mark.reasonConfirmed ? mark.reasonId : 'pending';
    counts.set(key, (counts.get(key) ?? 0) + 1);
  });
  return [...counts.entries()]
    .map(([reasonId, sessions]) => {
      const r = data.reasons.find((x) => x.id === reasonId);
      return { reasonId, label: r?.label ?? 'No reason yet', category: r?.category ?? ('pending' as const), sessions };
    })
    .sort((a, b) => b.sessions - a.sessions);
}

/* ---------------- Registers ---------------- */

export interface RegisterCompletion {
  total: number;
  onTime: number;
  late: { date: string; session: Session; group: string; at: string; deadline: string }[];
  missed: { date: string; session: Session; group: string }[];
}

/** How many registers were taken by their deadline (plus the grace minutes), taken late, or never taken. */
export function registerCompletion(data: SchoolData, filter: Filter): RegisterCompletion {
  const start = demoStart(data);
  const today = isoDate(new Date());
  const result: RegisterCompletion = { total: 0, onTime: 0, late: [], missed: [] };
  const groups = registrationGroups(data).filter((g) => filter.departmentId === 'all' || g.departmentId === filter.departmentId);
  for (const date of schoolDays(data, filter.from, filter.to)) {
    if (date >= today) break; // today's registers may still be open
    for (const group of groups) {
      for (const session of ['am', 'pm'] as Session[]) {
        result.total++;
        const deadline = deadlineFor(data, group, session);
        if (start !== null && date < start) {
          // Generated history: about one register in 30 is taken late.
          const r = makeRandom(hash(`reg|${group.id}|${date}|${session}`)).next();
          if (r < 0.033) result.late.push({ date, session, group: group.name, deadline, at: addMinutes(deadline, GRACE_MINUTES + 2 + Math.floor(r * 400)) });
          else result.onTime++;
          continue;
        }
        const rec = data.registers[registerKey(date, session, group.id)];
        if (!rec) result.missed.push({ date, session, group: group.name });
        else {
          const at = rec.submittedAt.slice(11, 16);
          if (at > addMinutes(deadline, GRACE_MINUTES)) result.late.push({ date, session, group: group.name, deadline, at });
          else result.onTime++;
        }
      }
    }
  }
  result.late.sort((a, b) => b.date.localeCompare(a.date));
  result.missed.sort((a, b) => b.date.localeCompare(a.date));
  return result;
}

/* ---------------- Export ---------------- */

export function statsCsv(data: SchoolData, stats: PupilStats[]): string {
  const rows = [['last_name', 'first_name', 'year', 'sessions_possible', 'attended', 'authorised_absence', 'unauthorised_absence', 'exclusion', 'late', 'attendance_percent']];
  const order = data.departments.flatMap((d) => d.years);
  for (const s of [...stats].sort((a, b) => order.indexOf(a.pupil.year) - order.indexOf(b.pupil.year) || a.pupil.lastName.localeCompare(b.pupil.lastName))) {
    rows.push([s.pupil.lastName, s.pupil.firstName, s.pupil.year, ...[s.possible, s.attended, s.authorised, s.unauthorised, s.exclusion, s.late].map(String), percent(s.attended, s.possible).toFixed(1)]);
  }
  return rows.map((r) => r.map((c) => (/[",\n]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c)).join(',')).join('\n');
}
