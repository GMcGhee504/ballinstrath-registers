import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { markKey, registerKey, submitRegister } from './registers';
import {
  absenceByWeekday,
  persistentAbsence,
  pupilStats,
  reasonsBreakdown,
  registerCompletion,
  schoolDays,
  statsCsv,
  totals,
  weeklyAttendance,
} from './reports';
import { buildSeed } from './seed';
import { Mark, SchoolData, Session } from './types';

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2026, 10, 3, 9, 30)); // Tuesday 3 November 2026
});
afterEach(() => vi.useRealTimers());

function realData(): SchoolData {
  const d = buildSeed();
  return { ...d, school: { ...d.school, demo: false } };
}

function put(data: SchoolData, pupilId: string, date: string, session: Session, value: Mark['value'], reasonId: string | null = null): SchoolData {
  const mark: Mark = { pupilId, date, session, value, reasonId, reasonConfirmed: true, source: '', arrival: value === 'late' ? '08:55' : '', setByOffice: true, updatedBy: 'x', updatedAt: `${date}T08:00:00` };
  return { ...data, marks: { ...data.marks, [markKey(date, session, pupilId)]: mark } };
}

describe('attendance figures', () => {
  it('counts half-day sessions, with school activities as attendance and closures left out', () => {
    let data = realData();
    const p = data.pupils[0];
    const f = { from: '2026-10-26', to: '2026-10-30', departmentId: 'all' as const };
    data = put(data, p.id, '2026-10-26', 'am', 'present');
    data = put(data, p.id, '2026-10-26', 'pm', 'late');
    data = put(data, p.id, '2026-10-27', 'am', 'absent', 'fixture');
    data = put(data, p.id, '2026-10-27', 'pm', 'absent', 'illness-short');
    data = put(data, p.id, '2026-10-28', 'am', 'absent', 'unknown');
    data = put(data, p.id, '2026-10-28', 'pm', 'absent', 'snow-day');
    const s = pupilStats(data, f, [p])[0];
    expect(s).toMatchObject({ possible: 5, attended: 3, authorised: 1, unauthorised: 1, late: 1 });
  });

  it('lists pupils below the persistent absence level, lowest first', () => {
    let data = realData();
    const [a, b, c] = data.pupils;
    const days = schoolDays(data, '2026-10-19', '2026-10-30');
    for (const date of days) {
      for (const session of ['am', 'pm'] as Session[]) {
        data = put(data, a.id, date, session, 'present');
        data = put(data, b.id, date, session, date === days[0] ? 'absent' : 'present', 'illness-short');
        data = put(data, c.id, date, session, days.indexOf(date) < 3 ? 'absent' : 'present', 'illness-short');
      }
    }
    const stats = pupilStats(data, { from: '2026-10-19', to: '2026-10-30', departmentId: 'all' }, [a, b, c]);
    expect(persistentAbsence(data, stats).map((s) => s.pupil.id)).toEqual([c.id]);
  });

  it('leaves holidays out', () => {
    const data = realData();
    expect(schoolDays(data, '2026-10-05', '2026-10-23')).toHaveLength(10);
  });
});

describe('registers', () => {
  it('counts registers taken late and never taken', () => {
    let data = realData();
    data = submitRegister(data, 'p1', '2026-11-02', 'am', {}, 'x', '2026-11-02T08:40:00');
    data = submitRegister(data, 'p1', '2026-11-02', 'pm', {}, 'x', '2026-11-02T14:20:00');
    const r = registerCompletion(data, { from: '2026-11-02', to: '2026-11-02', departmentId: 'junior' });
    expect(r.total).toBe(14);
    expect(r.onTime).toBe(1);
    expect(r.late.map((x) => x.group)).toEqual(['P1']);
    expect(r.missed).toHaveLength(12);
    expect(data.registers[registerKey('2026-11-02', 'am', 'p1')]).toBeDefined();
  });
});

describe('demo history', () => {
  function demo(): SchoolData {
    const d = buildSeed();
    return { ...d, simulatedDates: ['2026-11-03|known'] };
  }
  const term = { from: '2026-08-18', to: '2026-11-02', departmentId: 'all' as const };

  it('gives a realistic term: mid-90s attendance, a few persistent absentees, more absence on Mondays', () => {
    const data = demo();
    const stats = pupilStats(data, term);
    const t = totals(data, stats);
    expect(t.attendancePct).toBeGreaterThan(92);
    expect(t.attendancePct).toBeLessThan(97.5);
    expect(t.persistent).toBeGreaterThan(2);
    expect(t.persistent).toBeLessThan(25);
    const days = absenceByWeekday(data, term);
    expect(days[0].absencePct).toBeGreaterThan(days[2].absencePct);
    expect(weeklyAttendance(data, term).length).toBeGreaterThan(9);
    expect(reasonsBreakdown(data, term)[0].label).toBe('Illness (short)');
  });

  it('is the same every time', () => {
    expect(totals(demo(), pupilStats(demo(), term))).toEqual(totals(demo(), pupilStats(demo(), term)));
  });

  it('exports one CSV row per pupil', () => {
    const data = demo();
    const csv = statsCsv(data, pupilStats(data, term)).split('\n');
    expect(csv[0]).toContain('attendance_percent');
    expect(csv).toHaveLength(data.pupils.length + 1);
  });
});
