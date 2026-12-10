// Storage layer. The demo keeps everything in this browser only.
// A cloud store (for example Firebase) can replace this later by
// implementing the same interface.

import { buildSeed } from './seed';
import { SchoolData } from './types';

const KEY = 'school-register-poc:v1';

export interface DataStore {
  load(): SchoolData;
  save(data: SchoolData): void;
  reset(): SchoolData;
}

const DEFAULT_SETTINGS: SchoolData['settings'] = {
  escalateAt: '10:30',
  rollCallAt: '18:00',
  termStart: '2026-08-18',
  holidays: [{ name: 'October holiday', from: '2026-10-12', to: '2026-10-16' }],
  persistentBelow: 90,
};

/** Accepts saved data from this version or any earlier demo, filling in anything newer. */
export function migrate(value: unknown): SchoolData | null {
  const v = value as Omit<Partial<SchoolData>, 'version'> & { version?: number };
  if (!v || !Array.isArray(v.pupils) || !Array.isArray(v.groups) || !Array.isArray(v.staff)) return null;
  if (![1, 2, 3, 4, 5].includes(v.version ?? 0)) return null;
  // Version 3: registers are no longer assigned to teachers, and flexi boarders'
  // "boarding tonight" answers became one-day journeys home.
  const old = v as { boardingTonight?: Record<string, boolean> };
  const dayJourney: SchoolData['dayJourney'] = { ...(v.dayJourney ?? {}) };
  for (const [key, staying] of Object.entries(old.boardingTonight ?? {})) {
    if (staying && !dayJourney[key]) dayJourney[key] = { transportId: 'boarding', by: '', at: '' };
  }
  const { boardingTonight: _dropped, ...rest } = v as typeof v & { boardingTonight?: unknown };
  void _dropped;
  return {
    ...(rest as SchoolData),
    version: 5,
    groups: (v.groups ?? []).map((g) => (g.kind === 'registration' ? { ...g, tutorIds: [] } : g)),
    settings: { ...DEFAULT_SETTINGS, ...(v.settings ?? {}) },
    marks: v.marks ?? {},
    registers: v.registers ?? {},
    contacts: v.contacts ?? [],
    changes: v.changes ?? [],
    dayJourney,
    events: v.events ?? [],
    signOuts: v.signOuts ?? [],
    rollCalls: v.rollCalls ?? [],
    sickBay: v.sickBay ?? {},
    simulatedDates: v.simulatedDates ?? [],
  };
}

export const browserStore: DataStore = {
  load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const migrated = migrate(JSON.parse(raw));
        if (migrated) return migrated;
      }
    } catch {
      // Storage blocked or corrupt: fall back to the demo data.
    }
    return buildSeed();
  },
  save(data) {
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch {
      // Storage unavailable (private window, preview): changes last for this visit only.
    }
  },
  reset() {
    try {
      localStorage.removeItem(KEY);
    } catch {
      // Ignore.
    }
    return buildSeed();
  },
};
