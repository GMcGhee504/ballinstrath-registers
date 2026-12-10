// Pupil import and export as CSV, so a school can move its list in from a spreadsheet.

import { slug } from './seed';
import {
  BoardingType,
  Group,
  Pupil,
  SchoolData,
  WEEKDAYS,
  Weekday,
  departmentForYear,
} from './types';

export const PUPIL_COLUMNS = ['first_name', 'last_name', 'year', 'group', 'boarding', 'mon', 'tue', 'wed', 'thu', 'fri', 'notes'] as const;

const BOARDING_VALUES: Record<string, BoardingType> = {
  '': 'none',
  none: 'none',
  day: 'none',
  weekly: 'weekly',
  flexi: 'flexi',
  full: 'full',
  'full-time': 'full',
  fulltime: 'full',
};

/** Parses CSV text into rows, handling quoted fields, doubled quotes and newlines inside quotes. */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;
  const src = text.replace(/^﻿/, '');
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (inQuotes) {
      if (c === '"') {
        if (src[i + 1] === '"') {
          field += '"';
          i++;
        } else inQuotes = false;
      } else field += c;
    } else if (c === '"') inQuotes = true;
    else if (c === ',') {
      row.push(field);
      field = '';
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && src[i + 1] === '\n') i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else field += c;
  }
  if (field !== '' || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => r.some((cell) => cell.trim() !== ''));
}

function csvCell(value: string): string {
  return /[",\n\r]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
}

export function toCsv(rows: string[][]): string {
  return rows.map((r) => r.map(csvCell).join(',')).join('\n');
}

export function exportPupils(data: SchoolData): string {
  const label = (id: string) => data.transport.find((t) => t.id === id)?.label ?? id;
  const groupName = (id: string) => data.groups.find((g) => g.id === id)?.name ?? id;
  const rows = data.pupils.map((p) => [
    p.firstName,
    p.lastName,
    p.year,
    groupName(p.groupId),
    p.boarding,
    ...WEEKDAYS.map((d) => label(p.journey[d])),
    p.notes,
  ]);
  return toCsv([[...PUPIL_COLUMNS], ...rows]);
}

export interface ImportResult {
  pupils: Pupil[];
  newGroups: Group[];
  errors: string[];
  added: number;
  updated: number;
}

/**
 * Reads pupils from CSV. A row matching an existing pupil (same name and year)
 * updates them; other rows are added. Rows with problems are reported, not imported.
 */
export function importPupils(text: string, data: SchoolData): ImportResult {
  const rows = parseCsv(text);
  const errors: string[] = [];
  if (rows.length === 0) return { pupils: data.pupils, newGroups: [], errors: ['The file is empty.'], added: 0, updated: 0 };

  const header = rows[0].map((h) => slug(h).replace(/-/g, '_'));
  const col = (name: string) => header.indexOf(name);
  for (const required of ['first_name', 'last_name', 'year']) {
    if (col(required) < 0) errors.push(`The header row needs a "${required}" column.`);
  }
  if (errors.length) return { pupils: data.pupils, newGroups: [], errors, added: 0, updated: 0 };

  const transportByLabel = new Map(data.transport.map((t) => [t.label.toLowerCase(), t.id]));
  const pupils = data.pupils.map((p) => ({ ...p, journey: { ...p.journey } }));
  const groups = [...data.groups];
  const newGroups: Group[] = [];
  let added = 0;
  let updated = 0;
  let nextId = pupils.reduce((max, p) => Math.max(max, Number(p.id.replace(/\D/g, '')) || 0), 0) + 1;

  rows.slice(1).forEach((r, i) => {
    const line = i + 2;
    const get = (name: string) => (col(name) >= 0 ? (r[col(name)] ?? '').trim() : '');
    const firstName = get('first_name');
    const lastName = get('last_name');
    const year = get('year').toUpperCase();
    if (!firstName || !lastName) {
      errors.push(`Row ${line}: first and last name are both needed.`);
      return;
    }
    const departmentId = departmentForYear(year);
    if (!departmentId) {
      errors.push(`Row ${line}: "${get('year')}" is not a year from P1 to S6.`);
      return;
    }
    const boardingRaw = get('boarding').toLowerCase();
    const boarding = BOARDING_VALUES[boardingRaw];
    if (!boarding) {
      errors.push(`Row ${line}: boarding must be blank, weekly, flexi or full, not "${get('boarding')}".`);
      return;
    }

    const groupName = get('group') || year;
    let group = groups.find((g) => g.kind === 'registration' && g.name.toLowerCase() === groupName.toLowerCase());
    if (!group) {
      group = { id: slug(groupName) || `group-${groups.length + 1}`, name: groupName, kind: 'registration', departmentId, tutorIds: [], pupilIds: [] };
      groups.push(group);
      newGroups.push(group);
    }

    const journey = {} as Record<Weekday, string>;
    let journeyError = '';
    for (const d of WEEKDAYS) {
      const value = get(d);
      if (!value) {
        journey[d] = boarding === 'full' || boarding === 'weekly' ? 'boarding' : 'pu-3-40pm';
        continue;
      }
      const id = transportByLabel.get(value.toLowerCase());
      if (!id) journeyError = `Row ${line}: "${value}" is not one of the school's journey home options.`;
      else journey[d] = id;
    }
    if (journeyError) {
      errors.push(journeyError);
      return;
    }

    const existing = pupils.find(
      (p) => p.firstName.toLowerCase() === firstName.toLowerCase() && p.lastName.toLowerCase() === lastName.toLowerCase() && p.year === year,
    );
    const fields = { firstName, lastName, year, departmentId, groupId: group.id, boarding, journey, notes: get('notes') };
    if (existing) {
      Object.assign(existing, fields);
      updated++;
    } else {
      pupils.push({ id: `p${String(nextId++).padStart(3, '0')}`, ...fields });
      added++;
    }
  });

  return { pupils, newGroups, errors, added, updated };
}
