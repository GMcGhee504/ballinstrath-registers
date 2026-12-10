import { describe, expect, it } from 'vitest';
import { exportPupils, importPupils, parseCsv } from './csv';
import { buildSeed } from './seed';

describe('demo data', () => {
  const data = buildSeed();

  it('is the same every time', () => {
    expect(buildSeed()).toEqual(data);
  });

  it('has P1 to S6 and 15 boarders', () => {
    const years = new Set(data.pupils.map((p) => p.year));
    expect([...years]).toEqual(['P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6']);
    expect(data.pupils.filter((p) => p.boarding !== 'none')).toHaveLength(15);
  });

  it('gives every pupil a valid group and journey', () => {
    const transport = new Set(data.transport.map((t) => t.id));
    for (const p of data.pupils) {
      expect(data.groups.some((g) => g.id === p.groupId)).toBe(true);
      for (const id of Object.values(p.journey)) expect(transport.has(id)).toBe(true);
    }
  });

  it('sends full-time and weekly boarders to boarding every weeknight', () => {
    for (const p of data.pupils.filter((x) => x.boarding === 'full' || x.boarding === 'weekly')) {
      expect(Object.values(p.journey).every((j) => j === 'boarding')).toBe(true);
    }
  });
});

describe('CSV', () => {
  it('parses quotes, commas and newlines inside fields', () => {
    expect(parseCsv('a,"b, c","d ""e"""\n1,"two\nlines",3\n')).toEqual([
      ['a', 'b, c', 'd "e"'],
      ['1', 'two\nlines', '3'],
    ]);
  });

  it('round-trips the pupil list without changes', () => {
    const data = buildSeed();
    const result = importPupils(exportPupils(data), data);
    expect(result.errors).toEqual([]);
    expect(result.added).toBe(0);
    expect(result.updated).toBe(data.pupils.length);
    expect(result.pupils).toEqual(data.pupils);
  });

  it('adds new pupils and reports bad rows', () => {
    const data = buildSeed();
    const csv = [
      'First Name,Last Name,Year,Group,Boarding,Mon',
      'Morven,Strachan,p4,,,Bus - North',
      'No,Year,X9,,,',
      'Bad,Bus,S1,,,Bus - Nowhere',
      'Odd,Board,S2,,sometimes,',
    ].join('\n');
    const result = importPupils(csv, data);
    expect(result.added).toBe(1);
    expect(result.errors).toHaveLength(3);
    const added = result.pupils.find((p) => p.firstName === 'Morven')!;
    expect(added.year).toBe('P4');
    expect(added.departmentId).toBe('junior');
    expect(added.journey.mon).toBe('bus-north');
    expect(added.journey.tue).toBe('pu-3-40pm');
  });

  it('needs the name and year columns', () => {
    const result = importPupils('name,class\nA,B', buildSeed());
    expect(result.errors.length).toBeGreaterThan(0);
    expect(result.added).toBe(0);
  });
});
