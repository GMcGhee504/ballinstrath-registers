// Register rules, kept apart from the screens so they can be tested.
// Every function returns new data and never changes what it is given.

import { saveEvent } from './dayplan';
import { finishRollCall, markFound, signBackIn, signOut, startRollCall, toSickBay, tonightsBoarders } from './safety';
import { makeRandom } from './seed';
import {
  AbsenceReason,
  Category,
  ContactOutcome,
  Group,
  Mark,
  MarkValue,
  Pupil,
  SchoolData,
  SchoolEvent,
  Session,
  WEEKDAYS,
  Weekday,
  fullName,
} from './types';

/** Minutes after the deadline before a register counts as overdue. */
export const GRACE_MINUTES = 5;
/** Time the afternoon session starts, used to place late sign-ins. */
export const PM_START = '12:30';

export const SESSION_LABELS: Record<Session, string> = { am: 'Morning', pm: 'Afternoon' };

/* ---------------- Dates and times ---------------- */

export function isoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function hhmm(d: Date): string {
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function parseDate(date: string): Date {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(y, m - 1, d, 12);
}

export function addMinutes(time: string, minutes: number): string {
  const [h, m] = time.split(':').map(Number);
  const total = h * 60 + m + minutes;
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}

export function weekdayOf(date: string): Weekday | null {
  const idx = parseDate(date).getDay();
  return idx >= 1 && idx <= 5 ? WEEKDAYS[idx - 1] : null;
}

/** The school day to show: today on a weekday, otherwise the Friday just gone. */
export function currentSchoolDate(now: Date): string {
  const d = new Date(now);
  while (d.getDay() === 0 || d.getDay() === 6) d.setDate(d.getDate() - 1);
  return isoDate(d);
}

export function formatDate(date: string): string {
  return parseDate(date).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
}

export function schoolDaysBetween(from: string, to: string): string[] {
  const days: string[] = [];
  const d = parseDate(from);
  const end = parseDate(to);
  while (d <= end && days.length < 400) {
    if (d.getDay() >= 1 && d.getDay() <= 5) days.push(isoDate(d));
    d.setDate(d.getDate() + 1);
  }
  return days;
}

/* ---------------- Keys ---------------- */

export const markKey = (date: string, session: Session, pupilId: string) => `${date}|${session}|${pupilId}`;
export const registerKey = (date: string, session: Session, groupId: string) => `${date}|${session}|${groupId}`;
export const boardingKey = (date: string, pupilId: string) => `${date}|${pupilId}`;

/* ---------------- Describing marks ---------------- */

export function reasonOf(data: SchoolData, mark: Mark | undefined): AbsenceReason | undefined {
  return mark?.reasonId ? data.reasons.find((r) => r.id === mark.reasonId) : undefined;
}

/** "pending" means absent with no confirmed reason: unauthorised until the office resolves it. */
export function markCategory(data: SchoolData, mark: Pick<Mark, 'value' | 'reasonId' | 'reasonConfirmed'>): Category | 'pending' {
  if (mark.value !== 'absent') return 'attendance';
  const reason = mark.reasonId ? data.reasons.find((r) => r.id === mark.reasonId) : undefined;
  if (!reason || !mark.reasonConfirmed) return 'pending';
  return reason.category;
}

export function describeMark(data: SchoolData, mark: Mark | undefined): string {
  if (!mark) return 'Not marked';
  if (mark.value === 'present') return 'Present';
  if (mark.value === 'late') return mark.arrival ? `Late, arrived ${mark.arrival}` : 'Late';
  const reason = reasonOf(data, mark);
  if (!reason) return 'Absent, no reason';
  return mark.reasonConfirmed ? `Away: ${reason.label}` : `Away: ${reason.label} (to confirm)`;
}

/** Short tone used for colour and icon: matches the register colours in the design. */
export type Tone = 'present' | 'late' | 'unexplained' | 'authorised' | 'info' | 'none';

export function markTone(data: SchoolData, mark: Mark | undefined): Tone {
  if (!mark) return 'none';
  if (mark.value === 'present') return 'present';
  if (mark.value === 'late') return 'late';
  const cat = markCategory(data, mark);
  if (cat === 'pending' || cat === 'unauthorised') return 'unexplained';
  if (cat === 'attendance') return 'info';
  return 'authorised';
}

/* ---------------- Registers ---------------- */

export type RegisterStatus = 'submitted' | 'open' | 'overdue' | 'upcoming';

export function deadlineFor(data: SchoolData, group: Group, session: Session): string {
  const dept = data.departments.find((d) => d.id === group.departmentId) ?? data.departments[0];
  return session === 'am' ? dept.amDeadline : dept.pmDeadline;
}

export function registerStatus(data: SchoolData, group: Group, date: string, session: Session, now: Date): RegisterStatus {
  if (data.registers[registerKey(date, session, group.id)]) return 'submitted';
  const today = isoDate(now);
  if (date < today) return 'overdue';
  if (date > today) return 'upcoming';
  const time = hhmm(now);
  if (session === 'pm' && time < PM_START) return 'upcoming';
  return time > addMinutes(deadlineFor(data, group, session), GRACE_MINUTES) ? 'overdue' : 'open';
}

export function registrationGroups(data: SchoolData): Group[] {
  const order = [...data.departments.flatMap((d) => d.years)];
  return data.groups
    .filter((g) => g.kind === 'registration')
    .sort((a, b) => order.indexOf(a.name) - order.indexOf(b.name) || a.name.localeCompare(b.name));
}

export function pupilsInGroup(data: SchoolData, groupId: string): Pupil[] {
  return data.pupils
    .filter((p) => p.groupId === groupId)
    .sort((a, b) => a.lastName.localeCompare(b.lastName) || a.firstName.localeCompare(b.firstName));
}

export interface MarkInput {
  value: MarkValue;
  reasonId: string | null;
  source: string;
  arrival: string;
}

export interface ApplyResult {
  data: SchoolData;
  error?: string;
}

/**
 * Sets one mark. Teachers cannot overwrite a mark the office entered;
 * a reason given by a teacher stays unconfirmed until the office checks it.
 */
export function applyMark(
  data: SchoolData,
  pupilId: string,
  date: string,
  session: Session,
  input: MarkInput,
  by: string,
  asOffice: boolean,
  at: string,
): ApplyResult {
  const key = markKey(date, session, pupilId);
  const existing = data.marks[key];
  const absent = input.value === 'absent';
  const reasonId = absent ? input.reasonId : null;

  const same =
    existing &&
    existing.value === input.value &&
    existing.reasonId === reasonId &&
    (input.value !== 'late' || existing.arrival === input.arrival);

  if (existing?.setByOffice && !asOffice) {
    return same ? { data } : { data, error: 'The office has already recorded this pupil. Ask the office to change it.' };
  }
  if (same && (!asOffice || existing.reasonConfirmed || !reasonId)) return { data };

  const keepConfirmation = !!existing && existing.reasonConfirmed && existing.reasonId === reasonId;
  const mark: Mark = {
    pupilId,
    date,
    session,
    value: input.value,
    reasonId,
    reasonConfirmed: absent ? (asOffice ? !!reasonId : keepConfirmation) : true,
    source: absent && !asOffice ? input.source : '',
    arrival: input.value === 'late' ? input.arrival : '',
    setByOffice: asOffice || !!existing?.setByOffice,
    updatedBy: by,
    updatedAt: at,
  };
  return {
    data: {
      ...data,
      marks: { ...data.marks, [key]: mark },
      changes: [
        ...data.changes,
        { at, by, pupilId, date, session, from: describeMark(data, existing), to: describeMark(data, mark) },
      ],
    },
  };
}

/** Submits a register. Pupils the office has already recorded are left as the office set them, unless the office is submitting. */
export function submitRegister(
  data: SchoolData,
  groupId: string,
  date: string,
  session: Session,
  drafts: Record<string, MarkInput>,
  by: string,
  at: string,
  asOffice = false,
): SchoolData {
  let next = data;
  for (const [pupilId, input] of Object.entries(drafts)) {
    next = applyMark(next, pupilId, date, session, input, by, asOffice, at).data;
  }
  const key = registerKey(date, session, groupId);
  const existing = next.registers[key];
  return {
    ...next,
    registers: { ...next.registers, [key]: existing ?? { groupId, date, session, submittedBy: by, submittedAt: at } },
  };
}

/* ---------------- Office ---------------- */

export interface SessionSummary {
  onRoll: number;
  present: number;
  late: number;
  away: number; // accounted for: an attendance reason such as a fixture
  authorised: number;
  unexplained: number;
  notMarked: number;
}

export function sessionSummary(data: SchoolData, date: string, session: Session): SessionSummary {
  const s: SessionSummary = { onRoll: data.pupils.length, present: 0, late: 0, away: 0, authorised: 0, unexplained: 0, notMarked: 0 };
  for (const p of data.pupils) {
    const tone = markTone(data, data.marks[markKey(date, session, p.id)]);
    if (tone === 'present') s.present++;
    else if (tone === 'late') s.late++;
    else if (tone === 'info') s.away++;
    else if (tone === 'authorised') s.authorised++;
    else if (tone === 'unexplained') s.unexplained++;
    else s.notMarked++;
  }
  return s;
}

export interface FollowUp {
  pupil: Pupil;
  sessions: Session[];
  marks: Mark[];
  /** A reason a teacher gave that the office has not yet confirmed. */
  suggested: { reasonId: string; source: string } | null;
  contacts: SchoolData['contacts'];
  reached: boolean;
}

/** Pupils absent on this date with no confirmed reason: the office's list to work through. */
export function followUps(data: SchoolData, date: string): FollowUp[] {
  const list: FollowUp[] = [];
  for (const pupil of data.pupils) {
    const marks = (['am', 'pm'] as Session[])
      .map((s) => data.marks[markKey(date, s, pupil.id)])
      .filter((m): m is Mark => !!m && m.value === 'absent' && (!m.reasonId || !m.reasonConfirmed));
    if (!marks.length) continue;
    const contacts = data.contacts.filter((c) => c.pupilId === pupil.id && c.date === date);
    const withReason = marks.find((m) => m.reasonId);
    list.push({
      pupil,
      sessions: marks.map((m) => m.session),
      marks,
      suggested: withReason ? { reasonId: withReason.reasonId!, source: withReason.source } : null,
      contacts,
      reached: contacts.some((c) => c.outcome === 'reached'),
    });
  }
  return list.sort((a, b) => fullName(a.pupil).localeCompare(fullName(b.pupil)));
}

export function isEscalated(data: SchoolData, item: FollowUp, date: string, now: Date): boolean {
  return date === isoDate(now) && hhmm(now) >= data.settings.escalateAt && !item.reached && !item.suggested;
}

export function escalationContact(data: SchoolData, pupil: Pupil) {
  // The head of the pupil's school; the Head if there is none.
  const head = data.staff.find((s) => s.roles.includes('leader') && s.departmentIds.length === 1 && s.departmentIds[0] === pupil.departmentId);
  return head ?? data.staff.find((s) => s.roles.includes('leader'));
}

/** Office records the reason for an absence, confirming it, for every absent session that day. */
export function resolveAbsence(data: SchoolData, pupilId: string, date: string, reasonId: string, by: string, at: string): SchoolData {
  let next = data;
  for (const session of ['am', 'pm'] as Session[]) {
    const mark = next.marks[markKey(date, session, pupilId)];
    if (mark?.value === 'absent') next = applyMark(next, pupilId, date, session, { value: 'absent', reasonId, source: '', arrival: '' }, by, true, at).data;
  }
  return next;
}

export function recordContact(data: SchoolData, pupilId: string, date: string, outcome: ContactOutcome, note: string, by: string, at: string): SchoolData {
  const id = `c${data.contacts.length + 1}-${at}`;
  return { ...data, contacts: [...data.contacts, { id, pupilId, date, at, by, outcome, note }] };
}

/** Office enters a known absence ahead of the register, for one day or a range. */
export function recordAdvanceAbsence(
  data: SchoolData,
  pupilId: string,
  from: string,
  to: string,
  sessions: Session[],
  reasonId: string,
  by: string,
  at: string,
): { data: SchoolData; count: number } {
  let next = data;
  let count = 0;
  for (const date of schoolDaysBetween(from, to)) {
    for (const session of sessions) {
      next = applyMark(next, pupilId, date, session, { value: 'absent', reasonId, source: '', arrival: '' }, by, true, at).data;
      count++;
    }
  }
  return { data: next, count };
}

/** A pupil signs in late at the office: their mark becomes Late with the arrival time. */
export function signInLate(data: SchoolData, pupilId: string, date: string, arrival: string, by: string, at: string): SchoolData {
  const session: Session = arrival >= PM_START ? 'pm' : 'am';
  return applyMark(data, pupilId, date, session, { value: 'late', reasonId: null, source: '', arrival }, by, true, at).data;
}

/* ---------------- Journeys home ---------------- */

/**
 * How a pupil is getting home on a date: a change made for that day if there is one,
 * otherwise their usual journey for that weekday.
 */
export function effectiveJourney(data: SchoolData, pupil: Pupil, date: string): { id: string; changed: boolean } {
  const day = data.dayJourney[boardingKey(date, pupil.id)];
  const weekday = weekdayOf(date);
  const usual = weekday ? pupil.journey[weekday] : '';
  if (day) return { id: day.transportId, changed: day.transportId !== usual };
  return { id: usual, changed: false };
}

/** Changes a pupil's journey home for one day only. */
export function setDayJourney(data: SchoolData, pupilId: string, date: string, transportId: string, by: string, at: string): SchoolData {
  const key = boardingKey(date, pupilId);
  if (data.dayJourney[key]?.transportId === transportId) return data;
  return { ...data, dayJourney: { ...data.dayJourney, [key]: { transportId, by, at } } };
}

/* ---------------- Demo: a realistic school day ---------------- */

function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0;
  return h;
}

/** Groups the demo leaves for the visitor to take themselves. */
export const DEMO_OPEN_GROUPS = ['p1', 'p4', 's1', 's3'];

/**
 * Fills the demo with what a real day would hold: absences the office knew about,
 * the day's events, most registers taken with a few unexplained absences and lates,
 * and the evening in the castle once it has passed. Each part runs once per date.
 */
export function simulateDemoDay(data: SchoolData, date: string, now: Date): SchoolData {
  if (!data.school.demo || !weekdayOf(date)) return data;
  const past = date < isoDate(now);
  const time = hhmm(now);
  let next = data;
  const rand = makeRandom(hashString(date));
  const office = 'karen-mathieson';
  const stamp = (t: string) => `${date}T${t}:00`;
  const groups = registrationGroups(data);
  const pick = <T,>(items: T[]) => items[Math.floor(rand.next() * items.length)];

  // Absences the office already knew about at 08:15.
  const knownAway = new Set<string>();
  if (!next.simulatedDates.includes(`${date}|known`)) {
    const reasons = ['illness-short', 'med-appt', 'music-lesson', 'external-exam', 'family-reason'];
    for (const reasonId of reasons) {
      let pupil: Pupil;
      do pupil = pick(data.pupils);
      while (knownAway.has(pupil.id));
      knownAway.add(pupil.id);
      const sessions: Session[] = reasonId === 'illness-short' || reasonId === 'family-reason' ? ['am', 'pm'] : ['am'];
      next = recordAdvanceAbsence(next, pupil.id, date, date, sessions, reasonId, office, stamp('08:15')).data;
    }
    next = { ...next, simulatedDates: [...next.simulatedDates, `${date}|known`] };
  }

  // The day's events, set up the day before.
  if (!next.simulatedDates.includes(`${date}|events`)) {
    const hockey = data.groups.find((g) => g.id === '1st-xi-hockey');
    const s4 = data.pupils.filter((p) => p.year === 'S4');
    const musicians = [pick(data.pupils.filter((p) => ['P5', 'P6', 'P7'].includes(p.year))), pick(data.pupils.filter((p) => p.departmentId === 'senior')), pick(data.pupils.filter((p) => p.departmentId === 'senior'))];
    const events: SchoolEvent[] = [
      { id: `${date}-hockey`, title: 'Hockey v Fettermuir (away)', kind: 'fixture', date, start: '13:00', end: '16:30', offSite: true, reasonId: 'fixture', collectedFromEvent: true, pupilIds: hockey ? hockey.pupilIds : [], createdBy: 'iain-doig' },
      { id: `${date}-biology`, title: 'Biology field trip, Montrose Basin', kind: 'trip', date, start: '09:00', end: '12:00', offSite: true, reasonId: 'field-trip', collectedFromEvent: false, pupilIds: s4.slice(0, 7).map((p) => p.id), createdBy: 'morag-sturrock' },
      { id: `${date}-piano`, title: 'Piano', kind: 'music', date, start: '10:20', end: '10:50', offSite: false, reasonId: null, collectedFromEvent: false, pupilIds: [musicians[0].id], createdBy: 'alan-strachan' },
      { id: `${date}-violin`, title: 'Violin', kind: 'music', date, start: '11:00', end: '11:30', offSite: false, reasonId: null, collectedFromEvent: false, pupilIds: [musicians[1].id], createdBy: 'alan-strachan' },
      { id: `${date}-singing`, title: 'Singing', kind: 'music', date, start: '14:15', end: '14:45', offSite: false, reasonId: null, collectedFromEvent: false, pupilIds: [musicians[2].id], createdBy: 'alan-strachan' },
    ];
    for (const event of events) if (event.pupilIds.length) next = saveEvent(next, event, office, stamp('08:00'));
    next = { ...next, simulatedDates: [...next.simulatedDates, `${date}|events`] };
  }

  const runSession = (session: Session) => {
    const absentAm = new Set(
      Object.values(next.marks)
        .filter((m) => m.date === date && m.session === 'am' && m.value === 'absent' && markCategory(next, m) !== 'attendance')
        .map((m) => m.pupilId),
    );
    for (const group of groups) {
      if (DEMO_OPEN_GROUPS.includes(group.id)) continue;
      // Whoever is with the group takes the register: any teacher in that school.
      const teachers = next.staff.filter((st) => st.roles.includes('teacher') && st.departmentIds.includes(group.departmentId ?? 'junior'));
      const tutor = teachers.length ? pick(teachers).id : office;
      const deadline = deadlineFor(next, group, session);
      const submittedAt = addMinutes(deadline, -1 - Math.floor(rand.next() * 12));
      const drafts: Record<string, MarkInput> = {};
      for (const pupil of pupilsInGroup(next, group.id)) {
        const r = rand.next();
        if (session === 'pm' && absentAm.has(pupil.id)) {
          drafts[pupil.id] = { value: 'absent', reasonId: null, source: '', arrival: '' };
        } else if (r < 0.025) {
          drafts[pupil.id] = { value: 'absent', reasonId: null, source: '', arrival: '' };
        } else if (r < 0.035) {
          drafts[pupil.id] = { value: 'absent', reasonId: 'illness-short', source: 'Told by a classmate', arrival: '' };
        } else if (r < 0.06 && session === 'am') {
          drafts[pupil.id] = { value: 'late', reasonId: null, source: '', arrival: addMinutes(deadline, -2 - Math.floor(rand.next() * 8)) };
        } else drafts[pupil.id] = { value: 'present', reasonId: null, source: '', arrival: '' };

        // The morning register is where today's journey home is checked: flexi boarders say
        // whether they are staying, and a few day pupils change plans.
        if (session === 'am' && drafts[pupil.id].value !== 'absent') {
          const r2 = rand.next();
          if (pupil.boarding === 'flexi') {
            const usual = effectiveJourney(next, pupil, date).id;
            const staying = r2 < 0.6;
            const id = staying ? 'boarding' : usual === 'boarding' ? 'pu-5pm' : usual;
            next = setDayJourney(next, pupil.id, date, id, tutor, stamp(submittedAt));
          } else if (pupil.boarding === 'none' && r2 < 0.07) {
            next = setDayJourney(next, pupil.id, date, pick(['pu-5pm', 'late-pickup', 'pu-fixture-event', 'early-pickup']), tutor, stamp(submittedAt));
          }
        }
      }
      next = submitRegister(next, group.id, date, session, drafts, tutor, stamp(submittedAt));
    }
    next = { ...next, simulatedDates: [...next.simulatedDates, `${date}|${session}`] };
  };

  if (!next.simulatedDates.includes(`${date}|am`) && (past || time >= '08:50')) {
    runSession('am');
    // The office has already tried one family.
    const first = followUps(next, date).find((f) => !f.suggested);
    if (first && (past || time >= '09:10')) {
      next = recordContact(next, first.pupil.id, date, 'left-message', 'Mobile went to voicemail', office, stamp('09:05'));
    }
  }
  if (!next.simulatedDates.includes(`${date}|pm`) && (past || time >= '14:10')) runSession('pm');

  // After school in the castle: one boarder walks into town, one is in the sick bay.
  if (!next.simulatedDates.includes(`${date}|castle`) && (past || time >= '16:40')) {
    const boarders = tonightsBoarders(next, date).filter((b) => !b.oneOff);
    const senior = boarders.filter((b) => ['S4', 'S5', 'S6'].includes(b.pupil.year));
    const houseparent = 'neil-carnegie';
    if (senior.length) {
      const p = senior[0].pupil;
      next = signOut(next, p.id, date, '16:30', '18:00', 'Walk into Brechin with a friend', houseparent);
      if (past || time >= '17:55') next = signBackIn(next, p.id, date, '17:55');
    }
    const ill = boarders.find((b) => b.pupil.id !== senior[0]?.pupil.id);
    if (ill) next = toSickBay(next, ill.pupil.id, date, '16:40', 'gillian-carnegie');
    next = { ...next, simulatedDates: [...next.simulatedDates, `${date}|castle`] };
  }
  if (!next.simulatedDates.includes(`${date}|evening`) && (past || time >= '18:10')) {
    const started = startRollCall(next, 'evening', date, '18:02', 'neil-carnegie');
    next = started.data;
    for (const e of next.rollCalls.find((c) => c.id === started.id)!.expected) next = markFound(next, started.id, e.pupilId, true);
    next = finishRollCall(next, started.id, '18:06');
    next = { ...next, simulatedDates: [...next.simulatedDates, `${date}|evening`] };
  }
  return next;
}
