// Boarding and safety: tonight's boarders, sign-outs, the sick bay, and roll calls.

import { homeStatus } from './dayplan';
import { PM_START, applyMark, boardingKey, isoDate, markKey, schoolDaysBetween } from './registers';
import { Pupil, RollCall, RollCallKind, SchoolData, Session, SignOut } from './types';

/* ---------------- Tonight's boarders ---------------- */

export interface Boarder {
  pupil: Pupil;
  /** A day pupil staying for one night. */
  oneOff: boolean;
}

/** Everyone staying in the castle tonight: regular boarders and one-offs, but not anyone off school. */
export function tonightsBoarders(data: SchoolData, date: string): Boarder[] {
  return data.pupils
    .filter((p) => homeStatus(data, p, date) === 'boarding')
    .map((pupil) => ({ pupil, oneOff: pupil.boarding === 'none' }))
    .sort((a, b) => a.pupil.lastName.localeCompare(b.pupil.lastName) || a.pupil.firstName.localeCompare(b.pupil.firstName));
}

export type BoarderPlace = 'in' | 'signed-out' | 'sick-bay';

export function currentSignOut(data: SchoolData, pupilId: string, date: string): SignOut | undefined {
  return data.signOuts.find((s) => s.pupilId === pupilId && s.date === date && !s.returned);
}

export function whereIs(data: SchoolData, pupilId: string, date: string): BoarderPlace {
  if (currentSignOut(data, pupilId, date)) return 'signed-out';
  if (data.sickBay[boardingKey(date, pupilId)]) return 'sick-bay';
  return 'in';
}

export function isOverdue(signOut: SignOut, date: string, now: Date): boolean {
  if (signOut.returned) return false;
  const today = isoDate(now);
  if (date < today) return true;
  const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  return date === today && time > signOut.backBy;
}

export function signOut(data: SchoolData, pupilId: string, date: string, out: string, backBy: string, destination: string, by: string): SchoolData {
  if (currentSignOut(data, pupilId, date)) return data;
  const entry: SignOut = { id: `so-${data.signOuts.length + 1}-${date}-${out}`, pupilId, date, out, backBy, destination, returned: null, by };
  return { ...data, signOuts: [...data.signOuts, entry] };
}

export function signBackIn(data: SchoolData, pupilId: string, date: string, time: string): SchoolData {
  return { ...data, signOuts: data.signOuts.map((s) => (s.pupilId === pupilId && s.date === date && !s.returned ? { ...s, returned: time } : s)) };
}

/* ---------------- Sick bay ---------------- */

/** The next register after this moment: this morning, this afternoon, or the next school day's morning. */
export function nextRegister(data: SchoolData, date: string, time: string, departmentId: string): { date: string; session: Session } {
  const dept = data.departments.find((d) => d.id === departmentId) ?? data.departments[0];
  if (time < dept.amDeadline) return { date, session: 'am' };
  if (time < dept.pmDeadline) return { date, session: 'pm' };
  const d = new Date(`${date}T12:00:00`);
  d.setDate(d.getDate() + 1);
  const next = schoolDaysBetween(isoDate(d), isoDate(new Date(d.getTime() + 7 * 864e5)))[0];
  return { date: next, session: 'am' };
}

/**
 * Puts a boarder in the sick bay. The next register is filled in as "With Matron" so the
 * class teacher knows where they are; it still counts as attendance.
 */
export function toSickBay(data: SchoolData, pupilId: string, date: string, time: string, by: string): SchoolData {
  const pupil = data.pupils.find((p) => p.id === pupilId);
  if (!pupil) return data;
  const at = `${date}T${time}:00`;
  let next: SchoolData = { ...data, sickBay: { ...data.sickBay, [boardingKey(date, pupilId)]: { by, at } } };
  const target = nextRegister(data, date, time, pupil.departmentId);
  if (!next.marks[markKey(target.date, target.session, pupilId)]) {
    next = applyMark(next, pupilId, target.date, target.session, { value: 'absent', reasonId: 'with-matron', source: '', arrival: '' }, by, true, at).data;
  }
  return next;
}

export function leaveSickBay(data: SchoolData, pupilId: string, date: string): SchoolData {
  const sickBay = { ...data.sickBay };
  delete sickBay[boardingKey(date, pupilId)];
  return { ...data, sickBay };
}

/* ---------------- Roll calls ---------------- */

/** Reasons that keep a pupil on site even though they are not in class. */
const ON_SITE_REASONS = new Set(['music-lesson', 'lamda', 'with-matron']);

/** After this time, only boarders are expected on site for a fire roll call. */
export const DAY_ENDS = '17:30';

/**
 * Who should be on site right now, for a fire roll call. During the day: everyone registered
 * present or late, anyone in school but not in class, and anyone not yet registered (flagged).
 * In the evening: the boarders in the castle.
 */
export function fireExpected(data: SchoolData, date: string, time: string): { pupilId: string; note: string }[] {
  if (time >= DAY_ENDS) {
    return tonightsBoarders(data, date)
      .filter((b) => whereIs(data, b.pupil.id, date) !== 'signed-out')
      .map((b) => ({ pupilId: b.pupil.id, note: whereIs(data, b.pupil.id, date) === 'sick-bay' ? 'Sick bay' : 'Boarder' }));
  }
  const session: Session = time >= PM_START ? 'pm' : 'am';
  const list: { pupilId: string; note: string }[] = [];
  for (const pupil of data.pupils) {
    if (currentSignOut(data, pupil.id, date)) continue;
    const mark = data.marks[markKey(date, session, pupil.id)] ?? (session === 'pm' ? data.marks[markKey(date, 'am', pupil.id)] : undefined);
    if (!mark) {
      list.push({ pupilId: pupil.id, note: 'Not registered yet' });
      continue;
    }
    if (mark.value === 'present') list.push({ pupilId: pupil.id, note: '' });
    else if (mark.value === 'late') list.push({ pupilId: pupil.id, note: mark.arrival ? `Arrived ${mark.arrival}` : 'Late' });
    else if (mark.reasonId && ON_SITE_REASONS.has(mark.reasonId)) {
      list.push({ pupilId: pupil.id, note: data.reasons.find((r) => r.id === mark.reasonId)?.label ?? '' });
    }
  }
  return list;
}

/** Who should be at the evening roll call: tonight's boarders who are not signed out. */
export function eveningExpected(data: SchoolData, date: string): { pupilId: string; note: string }[] {
  return tonightsBoarders(data, date)
    .filter((b) => whereIs(data, b.pupil.id, date) !== 'signed-out')
    .map((b) => ({ pupilId: b.pupil.id, note: whereIs(data, b.pupil.id, date) === 'sick-bay' ? 'Sick bay' : b.oneOff ? 'One-off' : '' }));
}

export function startRollCall(
  data: SchoolData,
  kind: RollCallKind,
  date: string,
  time: string,
  by: string,
  id = `rc-${kind}-${date}-${time}-${data.rollCalls.length + 1}`,
): { data: SchoolData; id: string } {
  const expected = kind === 'fire' ? fireExpected(data, date, time) : eveningExpected(data, date);
  const call: RollCall = { id, kind, date, startedAt: time, finishedAt: null, by, expected, found: [] };
  return { data: { ...data, rollCalls: [...data.rollCalls, call] }, id };
}

export function markFound(data: SchoolData, id: string, pupilId: string, found: boolean): SchoolData {
  return {
    ...data,
    rollCalls: data.rollCalls.map((c) =>
      c.id !== id ? c : { ...c, found: found ? [...new Set([...c.found, pupilId])] : c.found.filter((x) => x !== pupilId) },
    ),
  };
}

export function finishRollCall(data: SchoolData, id: string, time: string): SchoolData {
  return { ...data, rollCalls: data.rollCalls.map((c) => (c.id === id ? { ...c, finishedAt: time } : c)) };
}

export function missing(call: RollCall): string[] {
  return call.expected.map((e) => e.pupilId).filter((id) => !call.found.includes(id));
}

export function latestRollCall(data: SchoolData, kind: RollCallKind, date: string): RollCall | undefined {
  return [...data.rollCalls].reverse().find((c) => c.kind === kind && c.date === date);
}
