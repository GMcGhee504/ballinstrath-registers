import { describe, expect, it } from 'vitest';
import { deleteEvent, eventSessions, homeLists, homeStatus, journeyChanges, saveEvent } from './dayplan';
import { applyMark, followUps, markKey, recordAdvanceAbsence, setDayJourney, simulateDemoDay, submitRegister } from './registers';
import { buildSeed } from './seed';
import { SchoolEvent } from './types';

const DATE = '2026-11-03';
const at = (t: string) => `${DATE}T${t}:00`;

function fixture(pupilIds: string[], overrides: Partial<SchoolEvent> = {}): SchoolEvent {
  return {
    id: 'ev1', title: 'Hockey v Kinloch', kind: 'fixture', date: DATE, start: '13:00', end: '16:30',
    offSite: true, reasonId: 'fixture', collectedFromEvent: true, pupilIds, createdBy: 'iain-doig', ...overrides,
  };
}

describe('events', () => {
  it('works out which registers an off-site event covers', () => {
    expect(eventSessions({ start: '13:00', end: '16:30', offSite: true })).toEqual(['pm']);
    expect(eventSessions({ start: '09:00', end: '12:00', offSite: true })).toEqual(['am']);
    expect(eventSessions({ start: '10:00', end: '15:00', offSite: true })).toEqual(['am', 'pm']);
    expect(eventSessions({ start: '10:20', end: '10:50', offSite: false })).toEqual([]);
  });

  it('fills the register, locks it for teachers, and sets the journey home', () => {
    const data = buildSeed();
    const [a, b] = data.pupils.filter((p) => p.year === 'S5');
    const next = saveEvent(data, fixture([a.id, b.id]), 'karen-mathieson', at('08:00'));
    const mark = next.marks[markKey(DATE, 'pm', a.id)];
    expect(mark).toMatchObject({ value: 'absent', reasonId: 'fixture', reasonConfirmed: true, setByOffice: true, eventId: 'ev1' });
    expect(next.marks[markKey(DATE, 'am', a.id)]).toBeUndefined();
    expect(applyMark(next, a.id, DATE, 'pm', { value: 'absent', reasonId: null, source: '', arrival: '' }, 'craig-milne', false, at('14:00')).error).toBeTruthy();
    expect(followUps(next, DATE)).toEqual([]);
    expect(homeStatus(next, a, DATE)).toBe('pu-fixture-event');
  });

  it('leaves an absence the office entered by hand', () => {
    const data = buildSeed();
    const p = data.pupils.find((x) => x.year === 'S5')!;
    const ill = recordAdvanceAbsence(data, p.id, DATE, DATE, ['am', 'pm'], 'illness-short', 'karen-mathieson', at('08:10')).data;
    const next = saveEvent(ill, fixture([p.id]), 'karen-mathieson', at('08:20'));
    expect(next.marks[markKey(DATE, 'pm', p.id)].reasonId).toBe('illness-short');
    expect(homeStatus(next, p, DATE)).toBe('absent');
  });

  it('removing an event clears what it filled in', () => {
    const data = buildSeed();
    const p = data.pupils.find((x) => x.year === 'S5')!;
    const withEvent = saveEvent(data, fixture([p.id]), 'karen-mathieson', at('08:00'));
    const removed = deleteEvent(withEvent, 'ev1', 'karen-mathieson', at('09:00'));
    expect(removed.events).toEqual([]);
    expect(removed.marks[markKey(DATE, 'pm', p.id)]).toBeUndefined();
    expect(homeStatus(removed, p, DATE)).toBe(p.journey.tue);
  });

  it('editing an event moves its marks', () => {
    const data = buildSeed();
    const [a, b] = data.pupils.filter((x) => x.year === 'S5');
    const first = saveEvent(data, fixture([a.id]), 'karen-mathieson', at('08:00'));
    const edited = saveEvent(first, fixture([b.id]), 'karen-mathieson', at('08:30'));
    expect(edited.events).toHaveLength(1);
    expect(edited.marks[markKey(DATE, 'pm', a.id)]).toBeUndefined();
    expect(edited.marks[markKey(DATE, 'pm', b.id)].eventId).toBe('ev1');
  });
});

describe('home time', () => {
  it('puts every pupil on exactly one list, with absent pupils on Absent', () => {
    const data = buildSeed();
    const p = data.pupils[0];
    const taken = submitRegister(data, p.groupId, DATE, 'am', { [p.id]: { value: 'absent', reasonId: null, source: '', arrival: '' } }, 'hannah-brodie', at('08:40'));
    const lists = homeLists(taken, DATE);
    expect(lists.reduce((n, l) => n + l.pupils.length, 0)).toBe(data.pupils.length);
    expect(lists.find((l) => l.optionId === 'absent')!.pupils.map((e) => e.pupil.id)).toEqual([p.id]);
  });

  it('lists one-day changes, including one-off boarding', () => {
    const data = buildSeed();
    const day = data.pupils.find((x) => x.boarding === 'none')!;
    const next = setDayJourney(data, day.id, DATE, 'boarding', 'hannah-brodie', at('08:40'));
    expect(journeyChanges(next, DATE).map((c) => [c.pupil.id, c.to])).toEqual([[day.id, 'boarding']]);
    const boarding = homeLists(next, DATE).find((l) => l.optionId === 'boarding')!;
    expect(boarding.pupils.find((e) => e.pupil.id === day.id)?.changed).toBe(true);
  });

  it('demo day: the hockey team is at the fixture, not absent, in the afternoon', () => {
    const day = simulateDemoDay(buildSeed(), DATE, new Date(2026, 10, 3, 15, 0));
    const hockey = day.events.find((e) => e.kind === 'fixture')!;
    for (const id of hockey.pupilIds) {
      expect(day.marks[markKey(DATE, 'pm', id)].reasonId === 'fixture' || day.marks[markKey(DATE, 'pm', id)].setByOffice).toBe(true);
    }
    const trip = day.events.find((e) => e.kind === 'trip')!;
    const back = trip.pupilIds.filter((id) => day.marks[markKey(DATE, 'pm', id)]?.value === 'present');
    expect(back.length).toBeGreaterThan(0);
  });
});
