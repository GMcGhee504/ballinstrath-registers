// The day sheet: events on a pupil's day, and the lists for home time.

import { PM_START, boardingKey, describeMark, effectiveJourney, markCategory, markKey } from './registers';
import { EventKind, Mark, Pupil, SchoolData, SchoolEvent, Session, TransportKind } from './types';

export const EVENT_KINDS: Record<EventKind, { label: string; offSite: boolean; reasonId: string | null }> = {
  fixture: { label: 'Fixture', offSite: true, reasonId: 'fixture' },
  trip: { label: 'Trip', offSite: true, reasonId: 'field-trip' },
  music: { label: 'Music or LAMDA lesson', offSite: false, reasonId: null },
  exam: { label: 'External exam', offSite: true, reasonId: 'external-exam' },
  other: { label: 'Other', offSite: false, reasonId: null },
};

/** Which registers an off-site event covers: morning if it starts before the afternoon session, afternoon if it runs into it. */
export function eventSessions(event: Pick<SchoolEvent, 'start' | 'end' | 'offSite'>): Session[] {
  if (!event.offSite) return [];
  const sessions: Session[] = [];
  if (event.start < PM_START) sessions.push('am');
  if ((event.end || event.start) > PM_START || event.start >= PM_START) sessions.push('pm');
  return sessions;
}

export function eventsFor(data: SchoolData, pupilId: string, date: string): SchoolEvent[] {
  return data.events.filter((e) => e.date === date && e.pupilIds.includes(pupilId)).sort((a, b) => a.start.localeCompare(b.start));
}

/** Short label for a register row: "Hockey v Fettermuir, leaves 13:00" or "Piano 10:20". */
export function eventTag(event: SchoolEvent): string {
  return event.offSite ? `${event.title}, leaves ${event.start}` : `${event.title} ${event.start}`;
}

function removeEventMarks(data: SchoolData, eventId: string, by: string, at: string): SchoolData {
  const marks = { ...data.marks };
  const changes = [...data.changes];
  for (const [key, mark] of Object.entries(data.marks)) {
    if (mark.eventId !== eventId) continue;
    delete marks[key];
    changes.push({ at, by, pupilId: mark.pupilId, date: mark.date, session: mark.session, from: describeMark(data, mark), to: 'Not marked' });
  }
  return { ...data, marks, changes };
}

function removeEventJourneys(data: SchoolData, event: SchoolEvent): SchoolData {
  if (!event.collectedFromEvent) return data;
  const dayJourney = { ...data.dayJourney };
  for (const id of event.pupilIds) {
    const key = boardingKey(event.date, id);
    if (dayJourney[key]?.transportId === 'pu-fixture-event') delete dayJourney[key];
  }
  return { ...data, dayJourney };
}

/**
 * Adds or updates an event. Off-site events fill the registers they cover with their reason,
 * entered as the office so teachers cannot overwrite them. A mark the office entered by hand
 * (for example an illness) is left alone.
 */
export function saveEvent(data: SchoolData, event: SchoolEvent, by: string, at: string): SchoolData {
  const previous = data.events.find((e) => e.id === event.id);
  let next = data;
  if (previous) {
    next = removeEventMarks(next, previous.id, by, at);
    next = removeEventJourneys(next, previous);
  }
  next = { ...next, events: [...next.events.filter((e) => e.id !== event.id), event] };

  const marks = { ...next.marks };
  const changes = [...next.changes];
  for (const pupilId of event.pupilIds) {
    for (const session of eventSessions(event)) {
      const key = markKey(event.date, session, pupilId);
      const existing = marks[key];
      if (existing?.setByOffice && !existing.eventId) continue;
      const mark: Mark = {
        pupilId,
        date: event.date,
        session,
        value: 'absent',
        reasonId: event.reasonId,
        reasonConfirmed: !!event.reasonId,
        source: '',
        arrival: '',
        setByOffice: true,
        eventId: event.id,
        updatedBy: by,
        updatedAt: at,
      };
      marks[key] = mark;
      changes.push({ at, by, pupilId, date: event.date, session, from: describeMark(next, existing), to: describeMark(next, mark) });
    }
    if (event.collectedFromEvent) {
      next = { ...next, dayJourney: { ...next.dayJourney, [boardingKey(event.date, pupilId)]: { transportId: 'pu-fixture-event', by, at } } };
    }
  }
  return { ...next, marks, changes };
}

export function deleteEvent(data: SchoolData, eventId: string, by: string, at: string): SchoolData {
  const event = data.events.find((e) => e.id === eventId);
  if (!event) return data;
  const next = removeEventJourneys(removeEventMarks(data, eventId, by, at), event);
  return { ...next, events: next.events.filter((e) => e.id !== eventId) };
}

/* ---------------- Home time ---------------- */

function awayFromSchool(data: SchoolData, mark: Mark | undefined): boolean {
  // Absent and not counted as attending: ill, on holiday and so on. Pupils at a fixture still go home.
  return !!mark && mark.value === 'absent' && markCategory(data, mark) !== 'attendance';
}

/** How a pupil leaves school today: a journey option id, or "absent" if they are not in school. */
export function homeStatus(data: SchoolData, pupil: Pupil, date: string): string {
  const am = data.marks[markKey(date, 'am', pupil.id)];
  const pm = data.marks[markKey(date, 'pm', pupil.id)];
  if (awayFromSchool(data, pm) || (!pm && awayFromSchool(data, am))) return 'absent';
  return effectiveJourney(data, pupil, date).id;
}

export interface HomeEntry {
  pupil: Pupil;
  changed: boolean;
}

export interface HomeList {
  optionId: string;
  label: string;
  kind: TransportKind;
  pupils: HomeEntry[];
}

/** One list per journey home option, in the order set up by the school, with today's pupils on each. */
export function homeLists(data: SchoolData, date: string): HomeList[] {
  const lists = new Map<string, HomeList>(data.transport.map((t) => [t.id, { optionId: t.id, label: t.label, kind: t.kind, pupils: [] }]));
  const year = [...data.departments.flatMap((d) => d.years)];
  const sorted = [...data.pupils].sort((a, b) => year.indexOf(a.year) - year.indexOf(b.year) || a.lastName.localeCompare(b.lastName));
  for (const pupil of sorted) {
    const id = homeStatus(data, pupil, date);
    const list = lists.get(id);
    if (!list) continue;
    list.pupils.push({ pupil, changed: id !== 'absent' && effectiveJourney(data, pupil, date).changed });
  }
  return [...lists.values()];
}

/** Pupils whose journey home today is different from their usual week. */
export function journeyChanges(data: SchoolData, date: string): { pupil: Pupil; from: string; to: string; by: string }[] {
  return data.pupils
    .map((pupil) => {
      const today = effectiveJourney(data, pupil, date);
      if (!today.changed) return null;
      const day = data.dayJourney[boardingKey(date, pupil.id)];
      const weekday = new Date(`${date}T12:00:00`).getDay();
      const usual = weekday >= 1 && weekday <= 5 ? pupil.journey[(['mon', 'tue', 'wed', 'thu', 'fri'] as const)[weekday - 1]] : '';
      return { pupil, from: usual, to: today.id, by: day?.by ?? '' };
    })
    .filter((c): c is { pupil: Pupil; from: string; to: string; by: string } => !!c)
    .sort((a, b) => a.pupil.lastName.localeCompare(b.pupil.lastName));
}
