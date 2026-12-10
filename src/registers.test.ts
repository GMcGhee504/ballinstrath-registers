import { describe, expect, it } from 'vitest';
import {
  DEMO_OPEN_GROUPS,
  applyMark,
  currentSchoolDate,
  effectiveJourney,
  followUps,
  isEscalated,
  markKey,
  markCategory,
  recordAdvanceAbsence,
  recordContact,
  registerKey,
  registerStatus,
  resolveAbsence,
  sessionSummary,
  setDayJourney,
  signInLate,
  simulateDemoDay,
  submitRegister,
} from './registers';
import { buildSeed } from './seed';
import { migrate } from './store';

const DATE = '2026-11-03'; // a Tuesday
const at = (t: string) => `${DATE}T${t}:00`;
const absent = { value: 'absent' as const, reasonId: null, source: '', arrival: '' };
const present = { value: 'present' as const, reasonId: null, source: '', arrival: '' };

function setup() {
  const data = buildSeed();
  const group = data.groups.find((g) => g.id === 'p1')!;
  const pupils = data.pupils.filter((p) => p.groupId === 'p1');
  return { data, group, pupils };
}

describe('register status', () => {
  const { data, group } = setup();
  it('is open before the deadline and overdue five minutes after', () => {
    expect(registerStatus(data, group, DATE, 'am', new Date(2026, 10, 3, 8, 30))).toBe('open');
    expect(registerStatus(data, group, DATE, 'am', new Date(2026, 10, 3, 8, 50))).toBe('open');
    expect(registerStatus(data, group, DATE, 'am', new Date(2026, 10, 3, 8, 51))).toBe('overdue');
  });
  it('does not open the afternoon register in the morning', () => {
    expect(registerStatus(data, group, DATE, 'pm', new Date(2026, 10, 3, 9, 0))).toBe('upcoming');
  });
  it('is submitted once taken', () => {
    const taken = submitRegister(data, 'p1', DATE, 'am', {}, 'hannah-brodie', at('08:40'));
    expect(registerStatus(taken, group, DATE, 'am', new Date(2026, 10, 3, 9, 30))).toBe('submitted');
  });
});

describe('marks', () => {
  it('stops a teacher overwriting a mark the office entered', () => {
    const { data, pupils } = setup();
    const p = pupils[0];
    const office = recordAdvanceAbsence(data, p.id, DATE, DATE, ['am'], 'med-appt', 'karen-mathieson', at('08:10')).data;
    const result = applyMark(office, p.id, DATE, 'am', present, 'hannah-brodie', false, at('08:40'));
    expect(result.error).toBeTruthy();
    expect(result.data.marks[markKey(DATE, 'am', p.id)].reasonId).toBe('med-appt');
    const submitted = submitRegister(office, 'p1', DATE, 'am', { [p.id]: present }, 'hannah-brodie', at('08:40'));
    expect(submitted.marks[markKey(DATE, 'am', p.id)].value).toBe('absent');
  });

  it('keeps a teacher reason unconfirmed until the office confirms it', () => {
    const { data, pupils } = setup();
    const p = pupils[1];
    const taught = submitRegister(
      data,
      'p1',
      DATE,
      'am',
      { [p.id]: { value: 'absent', reasonId: 'illness-short', source: 'Told by a classmate', arrival: '' } },
      'hannah-brodie',
      at('08:40'),
    );
    const mark = taught.marks[markKey(DATE, 'am', p.id)];
    expect(mark.reasonConfirmed).toBe(false);
    expect(markCategory(taught, mark)).toBe('pending');
    const list = followUps(taught, DATE);
    expect(list.map((f) => f.pupil.id)).toEqual([p.id]);
    expect(list[0].suggested).toEqual({ reasonId: 'illness-short', source: 'Told by a classmate' });

    const resolved = resolveAbsence(taught, p.id, DATE, 'illness-short', 'karen-mathieson', at('09:15'));
    expect(resolved.marks[markKey(DATE, 'am', p.id)].reasonConfirmed).toBe(true);
    expect(markCategory(resolved, resolved.marks[markKey(DATE, 'am', p.id)])).toBe('authorised');
    expect(followUps(resolved, DATE)).toEqual([]);
  });

  it('logs every change', () => {
    const { data, pupils } = setup();
    const p = pupils[2];
    let next = applyMark(data, p.id, DATE, 'am', absent, 'hannah-brodie', false, at('08:40')).data;
    next = signInLate(next, p.id, DATE, '09:20', 'karen-mathieson', at('09:20'));
    expect(next.changes.map((c) => [c.from, c.to])).toEqual([
      ['Not marked', 'Absent, no reason'],
      ['Absent, no reason', 'Late, arrived 09:20'],
    ]);
    expect(followUps(next, DATE)).toEqual([]);
  });

  it('records advance absences on school days only', () => {
    const { data, pupils } = setup();
    const result = recordAdvanceAbsence(data, pupils[0].id, '2026-11-06', '2026-11-09', ['am', 'pm'], 'holiday', 'karen-mathieson', at('08:00'));
    expect(result.count).toBe(4);
    expect(result.data.marks[markKey('2026-11-07', 'am', pupils[0].id)]).toBeUndefined();
  });
});

describe('follow-up and escalation', () => {
  it('escalates after the set time unless home has been reached', () => {
    const { data, pupils } = setup();
    const p = pupils[0];
    const next = applyMark(data, p.id, DATE, 'am', absent, 'hannah-brodie', false, at('08:40')).data;
    const item = () => followUps(called, DATE)[0];
    let called = next;
    expect(isEscalated(called, item(), DATE, new Date(2026, 10, 3, 10, 0))).toBe(false);
    expect(isEscalated(called, item(), DATE, new Date(2026, 10, 3, 10, 30))).toBe(true);
    called = recordContact(next, p.id, DATE, 'reached', 'Dentist', 'karen-mathieson', at('10:20'));
    expect(isEscalated(called, item(), DATE, new Date(2026, 10, 3, 10, 30))).toBe(false);
  });
});

describe('demo day', () => {
  it('fills the morning, leaves some registers for the visitor, and runs once', () => {
    const data = buildSeed();
    const now = new Date(2026, 10, 3, 9, 30);
    const day = simulateDemoDay(data, DATE, now);
    for (const id of DEMO_OPEN_GROUPS) expect(day.registers[registerKey(DATE, 'am', id)]).toBeUndefined();
    expect(day.registers[registerKey(DATE, 'am', 'p2')]).toBeDefined();
    expect(day.registers[registerKey(DATE, 'pm', 'p2')]).toBeUndefined();
    expect(followUps(day, DATE).length).toBeGreaterThan(0);
    expect(simulateDemoDay(day, DATE, now)).toBe(day);
    const s = sessionSummary(day, DATE, 'am');
    expect(s.present + s.late + s.away + s.authorised + s.unexplained + s.notMarked).toBe(s.onRoll);
  });

  it('adds the afternoon once it has passed', () => {
    const morning = simulateDemoDay(buildSeed(), DATE, new Date(2026, 10, 3, 9, 30));
    const later = simulateDemoDay(morning, DATE, new Date(2026, 10, 3, 15, 0));
    expect(later.registers[registerKey(DATE, 'pm', 'p2')]).toBeDefined();
  });

  it('shows Friday at the weekend', () => {
    expect(currentSchoolDate(new Date(2026, 10, 7, 10))).toBe('2026-11-06');
    expect(currentSchoolDate(new Date(2026, 10, 8, 10))).toBe('2026-11-06');
  });
});

describe('journeys home', () => {
  it('uses the usual week unless changed for the day', () => {
    const { data, pupils } = setup();
    const p = pupils[0];
    const usual = p.journey.tue;
    expect(effectiveJourney(data, p, DATE)).toEqual({ id: usual, changed: false });
    const changed = setDayJourney(data, p.id, DATE, 'late-pickup', 'hannah-brodie', at('08:40'));
    expect(effectiveJourney(changed, p, DATE)).toEqual({ id: 'late-pickup', changed: usual !== 'late-pickup' });
    expect(effectiveJourney(changed, p, '2026-11-04').id).toBe(p.journey.wed);
  });

  it('has no teacher assigned to any registration group', () => {
    expect(buildSeed().groups.filter((g) => g.kind === 'registration').every((g) => g.tutorIds.length === 0)).toBe(true);
  });
});

describe('saved data', () => {
  it('upgrades phase 1 data', () => {
    const old = { ...buildSeed(), version: 1 } as Record<string, unknown>;
    for (const k of ['marks', 'registers', 'contacts', 'changes', 'dayJourney', 'simulatedDates', 'settings', 'events', 'signOuts', 'rollCalls', 'sickBay']) delete old[k];
    const upgraded = migrate(old)!;
    expect(upgraded.version).toBe(5);
    expect(upgraded.events).toEqual([]);
    expect(upgraded.rollCalls).toEqual([]);
    expect(upgraded.settings.rollCallAt).toBe('18:00');
    expect(upgraded.marks).toEqual({});
    expect(upgraded.settings.escalateAt).toBe('10:30');
  });

  it('upgrades phase 2 data: no assigned registers, boarding answers become journeys', () => {
    const seed = buildSeed();
    const flexi = seed.pupils.find((p) => p.boarding === 'flexi')!;
    const old = {
      ...seed,
      version: 2,
      groups: seed.groups.map((g) => ({ ...g, tutorIds: ['hannah-brodie'] })),
      boardingTonight: { [`${DATE}|${flexi.id}`]: true },
    } as Record<string, unknown>;
    delete old.dayJourney;
    const upgraded = migrate(old)!;
    expect(upgraded.groups.filter((g) => g.kind === 'registration').every((g) => g.tutorIds.length === 0)).toBe(true);
    expect(upgraded.groups.find((g) => g.kind === 'activity')!.tutorIds).toEqual(['hannah-brodie']);
    expect(effectiveJourney(upgraded, flexi, DATE).id).toBe('boarding');
    expect('boardingTonight' in upgraded).toBe(false);
  });
});
