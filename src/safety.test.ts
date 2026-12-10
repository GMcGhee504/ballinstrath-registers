import { describe, expect, it } from 'vitest';
import { saveEvent } from './dayplan';
import { markKey, recordAdvanceAbsence, setDayJourney, simulateDemoDay, submitRegister } from './registers';
import {
  eveningExpected,
  finishRollCall,
  fireExpected,
  isOverdue,
  markFound,
  missing,
  nextRegister,
  signBackIn,
  signOut,
  startRollCall,
  toSickBay,
  tonightsBoarders,
  whereIs,
} from './safety';
import { buildSeed } from './seed';

const DATE = '2026-11-03'; // Tuesday
const at = (t: string) => `${DATE}T${t}:00`;

describe("tonight's boarders", () => {
  it('includes regular boarders and one-offs, and leaves out boarders who are off school', () => {
    const data = buildSeed();
    const dayPupil = data.pupils.find((p) => p.boarding === 'none')!;
    const fullTime = data.pupils.find((p) => p.boarding === 'full')!;
    let next = setDayJourney(data, dayPupil.id, DATE, 'boarding', 'hannah-brodie', at('08:40'));
    next = recordAdvanceAbsence(next, fullTime.id, DATE, DATE, ['am', 'pm'], 'illness-short', 'karen-mathieson', at('08:10')).data;
    const list = tonightsBoarders(next, DATE);
    expect(list.find((b) => b.pupil.id === dayPupil.id)?.oneOff).toBe(true);
    expect(list.some((b) => b.pupil.id === fullTime.id)).toBe(false);
  });
});

describe('signing out', () => {
  it('flags a boarder who is not back on time, until they sign back in', () => {
    const data = buildSeed();
    const p = data.pupils.find((x) => x.boarding === 'full')!;
    const out = signOut(data, p.id, DATE, '16:30', '18:00', 'Town', 'neil-carnegie');
    expect(whereIs(out, p.id, DATE)).toBe('signed-out');
    const entry = out.signOuts[0];
    expect(isOverdue(entry, DATE, new Date(2026, 10, 3, 17, 59))).toBe(false);
    expect(isOverdue(entry, DATE, new Date(2026, 10, 3, 18, 1))).toBe(true);
    const back = signBackIn(out, p.id, DATE, '18:05');
    expect(whereIs(back, p.id, DATE)).toBe('in');
    expect(isOverdue(back.signOuts[0], DATE, new Date(2026, 10, 3, 19, 0))).toBe(false);
    expect(eveningExpected(out, DATE).some((e) => e.pupilId === p.id)).toBe(false);
  });
});

describe('sick bay', () => {
  it('fills the next register with With Matron', () => {
    const data = buildSeed();
    const p = data.pupils.find((x) => x.boarding === 'full')!;
    expect(nextRegister(data, DATE, '19:00', p.departmentId)).toEqual({ date: '2026-11-04', session: 'am' });
    expect(nextRegister(data, '2026-11-06', '19:00', p.departmentId)).toEqual({ date: '2026-11-09', session: 'am' });
    const next = toSickBay(data, p.id, DATE, '19:00', 'gillian-carnegie');
    expect(whereIs(next, p.id, DATE)).toBe('sick-bay');
    expect(next.marks[markKey('2026-11-04', 'am', p.id)]).toMatchObject({ reasonId: 'with-matron', setByOffice: true });
  });
});

describe('roll calls', () => {
  it('fire roll call in the day: registered pupils, pupils in school but not in class, and the unregistered', () => {
    const data = buildSeed();
    const [a, b, c, d] = data.pupils.filter((p) => p.groupId === 'p1');
    let next = submitRegister(
      data,
      'p1',
      DATE,
      'am',
      {
        [a.id]: { value: 'present', reasonId: null, source: '', arrival: '' },
        [b.id]: { value: 'absent', reasonId: null, source: '', arrival: '' },
      },
      'hannah-brodie',
      at('08:40'),
    );
    next = recordAdvanceAbsence(next, c.id, DATE, DATE, ['am'], 'music-lesson', 'karen-mathieson', at('08:10')).data;
    next = saveEvent(next, { id: 'trip', title: 'Trip', kind: 'trip', date: DATE, start: '09:00', end: '12:00', offSite: true, reasonId: 'field-trip', collectedFromEvent: false, pupilIds: [d.id], createdBy: 'x' }, 'x', at('08:00'));
    const list = fireExpected(next, DATE, '10:00');
    const ids = list.map((e) => e.pupilId);
    expect(ids).toContain(a.id);
    expect(ids).not.toContain(b.id);
    expect(list.find((e) => e.pupilId === c.id)?.note).toBe('Music Lesson');
    expect(ids).not.toContain(d.id);
    expect(list.find((e) => e.pupilId === data.pupils.find((p) => p.groupId === 's1')!.id)?.note).toBe('Not registered yet');
  });

  it('fire roll call in the evening: boarders in the castle only', () => {
    const data = buildSeed();
    const list = fireExpected(data, DATE, '20:00');
    expect(list.length).toBe(tonightsBoarders(data, DATE).length);
  });

  it('tracks who has been found and who is missing', () => {
    const data = buildSeed();
    const started = startRollCall(data, 'evening', DATE, '18:00', 'neil-carnegie');
    const call = () => next.rollCalls.find((c) => c.id === started.id)!;
    let next = started.data;
    const [first, second] = call().expected;
    next = markFound(next, started.id, first.pupilId, true);
    next = markFound(next, started.id, second.pupilId, true);
    next = markFound(next, started.id, second.pupilId, false);
    expect(call().found).toEqual([first.pupilId]);
    expect(missing(call())).toHaveLength(call().expected.length - 1);
    next = finishRollCall(next, started.id, '18:10');
    expect(call().finishedAt).toBe('18:10');
  });

  it('demo evening: roll call taken with everyone found', () => {
    const day = simulateDemoDay(buildSeed(), DATE, new Date(2026, 10, 3, 20, 0));
    const evening = day.rollCalls.find((c) => c.kind === 'evening' && c.date === DATE)!;
    expect(evening.finishedAt).toBeTruthy();
    expect(missing(evening)).toEqual([]);
    expect(day.signOuts.length).toBe(1);
  });
});
