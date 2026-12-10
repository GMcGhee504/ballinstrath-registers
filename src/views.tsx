import { useMemo, useState } from 'react';
import { useApp } from './App';
import { exportPupils, importPupils, ImportResult } from './csv';
import { buildSeed, slug } from './seed';
import {
  AbsenceReason,
  BOARDING_LABELS,
  BoardingType,
  CATEGORY_LABELS,
  Category,
  Group,
  JUNIOR_YEARS,
  Pupil,
  ROLE_LABELS,
  SENIOR_YEARS,
  SchoolData,
  TRANSPORT_KIND_LABELS,
  TransportKind,
  WEEKDAYS,
  Weekday,
  departmentForYear,
  fullName,
} from './types';
import { Avatar, BoardingPill, ConfirmButton, PageHeader, Panel } from './ui';
import { MarkChip, useNow } from './registerViews';
import { SESSION_LABELS, currentSchoolDate, effectiveJourney, isoDate } from './registers';
import { percent, pupilStats } from './reports';

const DAY_NAMES: Record<Weekday, string> = { mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday' };

/** Today's school day; at the weekend, the coming Monday. */
function schoolDay(now = new Date()): { day: Weekday; label: string } {
  const idx = now.getDay(); // 0 Sunday
  if (idx === 0 || idx === 6) return { day: 'mon', label: 'Monday (next school day)' };
  const day = WEEKDAYS[idx - 1];
  return { day, label: `Today, ${DAY_NAMES[day]}` };
}

function transportLabel(data: SchoolData, id: string) {
  return data.transport.find((t) => t.id === id)?.label ?? 'Not set';
}

function tutorNames(data: SchoolData, group: Group) {
  return group.tutorIds
    .map((id) => data.staff.find((s) => s.id === id))
    .filter(Boolean)
    .map((s) => `${s!.title} ${s!.lastName}`)
    .join(', ');
}

function groupPupils(data: SchoolData, group: Group): Pupil[] {
  const list = group.kind === 'registration' ? data.pupils.filter((p) => p.groupId === group.id) : data.pupils.filter((p) => group.pupilIds.includes(p.id));
  return [...list].sort((a, b) => a.lastName.localeCompare(b.lastName) || a.firstName.localeCompare(b.firstName));
}

/* ---------------- Overview ---------------- */

export function OverviewView() {
  const { data, user } = useApp();
  const { day, label } = schoolDay();

  const now = useNow();
  const registerDate = currentSchoolDate(now);
  const boarders = data.pupils.filter((p) => p.boarding !== 'none');
  const boardingTonight = data.pupils.filter((p) => effectiveJourney(data, p, registerDate).id === 'boarding');
  const byType = (t: BoardingType) => boarders.filter((p) => p.boarding === t).length;

  const journeyCounts = useMemo(() => {
    const counts = new Map<TransportKind, number>();
    for (const p of data.pupils) {
      const kind = data.transport.find((t) => t.id === effectiveJourney(data, p, registerDate).id)?.kind;
      if (kind) counts.set(kind, (counts.get(kind) ?? 0) + 1);
    }
    return counts;
  }, [data, registerDate]);

  return (
    <div className="stack">
      <PageHeader title={`Good morning, ${user.title} ${user.lastName}`} summary={`${label}. ${data.pupils.length} pupils on the roll from P1 to S6.`} />

      <div className="grid-2">
        {data.departments.map((dept) => {
          const pupils = data.pupils.filter((p) => p.departmentId === dept.id);
          return (
            <section className="card" key={dept.id}>
              <div className="card-head">
                <h2 className="section-title">{dept.name}</h2>
                <span className="figure">{pupils.length}</span>
              </div>
              <p className="muted small-text">
                Registers close at <span className="mono">{dept.amDeadline}</span> and <span className="mono">{dept.pmDeadline}</span>
              </p>
              <div className="year-bars" role="list">
                {dept.years.map((y) => {
                  const n = pupils.filter((p) => p.year === y).length;
                  const max = Math.max(1, ...dept.years.map((yy) => pupils.filter((p) => p.year === yy).length));
                  return (
                    <div className="year-bar" role="listitem" key={y}>
                      <span className="year-label mono">{y}</span>
                      <span className="year-track">
                        <span className="year-fill" style={{ width: `${(n / max) * 100}%` }} />
                      </span>
                      <span className="year-count mono">{n}</span>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      <div className="grid-2">
        <section className="card">
          <div className="card-head">
            <h2 className="section-title">Castle</h2>
            <span className="figure">{boarders.length}</span>
          </div>
          <dl className="facts">
            <div>
              <dt>Full-time</dt>
              <dd>{byType('full')}</dd>
            </div>
            <div>
              <dt>Weekly</dt>
              <dd>{byType('weekly')}</dd>
            </div>
            <div>
              <dt>Flexi</dt>
              <dd>{byType('flexi')}</dd>
            </div>
            <div>
              <dt>Boarding tonight</dt>
              <dd>{boardingTonight.length}</dd>
            </div>
          </dl>
          <p className="muted small-text">Evening roll call at about {data.settings.rollCallAt}. Flexi boarders confirm each morning on the register.</p>
        </section>

        <section className="card">
          <h2 className="section-title">Journeys home, {DAY_NAMES[day]}</h2>
          <dl className="facts">
            {(['pickup', 'bus', 'dropoff', 'boarding'] as TransportKind[]).map((k) => (
              <div key={k}>
                <dt>{TRANSPORT_KIND_LABELS[k]}</dt>
                <dd>{journeyCounts.get(k) ?? 0}</dd>
              </div>
            ))}
          </dl>
          <p className="muted small-text">Each pupil's usual week, plus any changes made on today's registers.</p>
        </section>
      </div>

      <section className="card roadmap">
        <h2 className="section-title">What this demo covers</h2>
        <ol className="phases">
          <li className="done">
            <strong>Foundations</strong>
            <span>Pupils, staff, groups, journeys home, codes and import from a spreadsheet</span>
          </li>
          <li className="done">
            <strong>Registers</strong>
            <span>Morning and afternoon registers, missing registers and the unexplained absence list</span>
          </li>
          <li className="done">
            <strong>Day sheet</strong>
            <span>Events, one-day changes and home-time lists</span>
          </li>
          <li className="done">
            <strong>Boarding and safety</strong>
            <span>Evening roll call, sign-outs and the fire roll call</span>
          </li>
          <li className="done">
            <strong>Reports</strong>
            <span>Attendance percentages, exports and the change history</span>
          </li>
        </ol>
      </section>
    </div>
  );
}

/* ---------------- Pupils ---------------- */

export function PupilsView() {
  const { data, can } = useApp();
  const { day } = schoolDay();
  const [query, setQuery] = useState('');
  const [dept, setDept] = useState('all');
  const [year, setYear] = useState('all');
  const [boarding, setBoarding] = useState('all');
  const [openId, setOpenId] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);

  const years = dept === 'junior' ? JUNIOR_YEARS : dept === 'senior' ? SENIOR_YEARS : [...JUNIOR_YEARS, ...SENIOR_YEARS];
  const yearOrder = [...JUNIOR_YEARS, ...SENIOR_YEARS];

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.pupils
      .filter((p) => (dept === 'all' ? true : p.departmentId === dept))
      .filter((p) => (year === 'all' ? true : p.year === year))
      .filter((p) => (boarding === 'all' ? true : boarding === 'boarders' ? p.boarding !== 'none' : p.boarding === boarding))
      .filter((p) => !q || fullName(p).toLowerCase().includes(q) || `${p.lastName} ${p.firstName}`.toLowerCase().includes(q))
      .sort((a, b) => yearOrder.indexOf(a.year) - yearOrder.indexOf(b.year) || a.lastName.localeCompare(b.lastName) || a.firstName.localeCompare(b.firstName));
  }, [data.pupils, query, dept, year, boarding]); // eslint-disable-line react-hooks/exhaustive-deps

  const open = data.pupils.find((p) => p.id === openId) ?? null;

  return (
    <div className="stack">
      <PageHeader
        title="Pupils"
        summary={`${list.length} of ${data.pupils.length} pupils shown.`}
        actions={
          can('editPupils') && (
            <button type="button" className="btn primary" onClick={() => setAdding(true)}>
              Add pupil
            </button>
          )
        }
      />
      <div className="filters">
        <label className="field grow">
          <span className="field-label">Search</span>
          <input id="pupil-search" type="search" placeholder="Name" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <label className="field">
          <span className="field-label">School</span>
          <select
            id="pupil-dept"
            value={dept}
            onChange={(e) => {
              setDept(e.target.value);
              setYear('all');
            }}
          >
            <option value="all">Whole school</option>
            {data.departments.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span className="field-label">Year</span>
          <select id="pupil-year" value={year} onChange={(e) => setYear(e.target.value)}>
            <option value="all">All years</option>
            {years.map((y) => (
              <option key={y}>{y}</option>
            ))}
          </select>
        </label>
        <label className="field">
          <span className="field-label">Boarding</span>
          <select id="pupil-boarding" value={boarding} onChange={(e) => setBoarding(e.target.value)}>
            <option value="all">Everyone</option>
            <option value="boarders">All boarders</option>
            <option value="full">Full-time</option>
            <option value="weekly">Weekly</option>
            <option value="flexi">Flexi</option>
            <option value="none">Day pupils</option>
          </select>
        </label>
      </div>

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Year</th>
              <th scope="col" className="hide-sm">Boarding</th>
              <th scope="col">Home on {DAY_NAMES[day]}</th>
            </tr>
          </thead>
          <tbody>
            {list.map((p) => (
              <tr key={p.id}>
                <td>
                  <button type="button" className="row-link" onClick={() => setOpenId(p.id)}>
                    <Avatar name={fullName(p)} small />
                    <span>
                      <span className="strong">{p.lastName}</span>, {p.firstName}
                    </span>
                  </button>
                </td>
                <td className="mono">{p.year}</td>
                <td className="hide-sm">{p.boarding === 'none' ? <span className="muted">Day</span> : <BoardingPill type={p.boarding} />}</td>
                <td>
                  <JourneyTag data={data} id={effectiveJourney(data, p, currentSchoolDate(new Date())).id} />
                </td>
              </tr>
            ))}
            {list.length === 0 && (
              <tr>
                <td colSpan={4} className="empty">
                  No pupils match. Clear the search or change the filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {open && <PupilPanel pupil={open} onClose={() => setOpenId(null)} />}
      {adding && <PupilPanel pupil={null} onClose={() => setAdding(false)} />}
    </div>
  );
}

function JourneyTag({ data, id }: { data: SchoolData; id: string }) {
  const kind = data.transport.find((t) => t.id === id)?.kind ?? 'pickup';
  return <span className={`journey journey-${kind}`}>{transportLabel(data, id)}</span>;
}

function TransportSelect({ id, value, onChange }: { id: string; value: string; onChange: (v: string) => void }) {
  const { data } = useApp();
  const kinds: TransportKind[] = ['pickup', 'bus', 'dropoff', 'boarding'];
  return (
    <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
      {kinds.map((k) => (
        <optgroup key={k} label={TRANSPORT_KIND_LABELS[k]}>
          {data.transport
            .filter((t) => t.kind === k)
            .map((t) => (
              <option key={t.id} value={t.id}>
                {t.label}
              </option>
            ))}
        </optgroup>
      ))}
    </select>
  );
}

function blankPupil(data: SchoolData): Pupil {
  return {
    id: '',
    firstName: '',
    lastName: '',
    year: 'P1',
    departmentId: 'junior',
    groupId: data.groups.find((g) => g.kind === 'registration' && g.name === 'P1')?.id ?? '',
    boarding: 'none',
    journey: { mon: 'pu-3-40pm', tue: 'pu-3-40pm', wed: 'pu-3-40pm', thu: 'pu-3-40pm', fri: 'pu-3-40pm' },
    notes: '',
  };
}

function PupilPanel({ pupil, onClose }: { pupil: Pupil | null; onClose: () => void }) {
  const { data, update, can, toast } = useApp();
  const editable = can('editPupils');
  const [draft, setDraft] = useState<Pupil>(() => (pupil ? { ...pupil, journey: { ...pupil.journey } } : blankPupil(data)));
  const [error, setError] = useState('');
  const isNew = !pupil;

  const regGroups = data.groups.filter((g) => g.kind === 'registration' && g.departmentId === draft.departmentId);
  const activities = pupil ? data.groups.filter((g) => g.kind === 'activity' && g.pupilIds.includes(pupil.id)) : [];

  const set = <K extends keyof Pupil>(key: K, value: Pupil[K]) => setDraft((d) => ({ ...d, [key]: value }));

  const changeYear = (year: string) => {
    const departmentId = departmentForYear(year) ?? 'junior';
    const sameNameGroup = data.groups.find((g) => g.kind === 'registration' && g.name === year);
    setDraft((d) => ({ ...d, year, departmentId, groupId: sameNameGroup?.id ?? d.groupId }));
  };

  const changeBoarding = (boarding: BoardingType) => {
    setDraft((d) => {
      const journey = { ...d.journey };
      if (boarding === 'full' || boarding === 'weekly') for (const day of WEEKDAYS) journey[day] = 'boarding';
      if (boarding === 'none') for (const day of WEEKDAYS) if (journey[day] === 'boarding') journey[day] = 'pu-3-40pm';
      return { ...d, boarding, journey };
    });
  };

  const save = () => {
    if (!draft.firstName.trim() || !draft.lastName.trim()) {
      setError('Enter a first and last name.');
      return;
    }
    if (!draft.groupId) {
      setError('Choose a registration group.');
      return;
    }
    const clean = { ...draft, firstName: draft.firstName.trim(), lastName: draft.lastName.trim() };
    update((d) => {
      if (isNew) {
        const next = d.pupils.reduce((max, p) => Math.max(max, Number(p.id.replace(/\D/g, '')) || 0), 0) + 1;
        return { ...d, pupils: [...d.pupils, { ...clean, id: `p${String(next).padStart(3, '0')}` }] };
      }
      return { ...d, pupils: d.pupils.map((p) => (p.id === clean.id ? clean : p)) };
    });
    toast(isNew ? `Added ${fullName(clean)}` : `Saved ${fullName(clean)}`);
    onClose();
  };

  const remove = () => {
    if (!pupil) return;
    update((d) => ({
      ...d,
      pupils: d.pupils.filter((p) => p.id !== pupil.id),
      groups: d.groups.map((g) => ({ ...g, pupilIds: g.pupilIds.filter((id) => id !== pupil.id) })),
    }));
    toast(`Removed ${fullName(pupil)} from the roll`);
    onClose();
  };

  const title = isNew ? 'Add pupil' : fullName(draft);

  if (!editable && pupil) {
    return (
      <Panel title={title} onClose={onClose}>
        <div className="profile">
          <Avatar name={fullName(pupil)} large />
          <div>
            <div className="profile-name">{fullName(pupil)}</div>
            <div className="muted">
              {pupil.year} · {data.departments.find((d) => d.id === pupil.departmentId)?.name}
            </div>
            <BoardingPill type={pupil.boarding} />
          </div>
        </div>
        <TodayMarks pupil={pupil} />
        <h3 className="sub-title">Usual journey home</h3>
        <WeekTable data={data} pupil={pupil} />
        {activities.length > 0 && (
          <>
            <h3 className="sub-title">Activity groups</h3>
            <p>{activities.map((a) => a.name).join(', ')}</p>
          </>
        )}
        {pupil.notes && (
          <>
            <h3 className="sub-title">Notes</h3>
            <p>{pupil.notes}</p>
          </>
        )}
        <p className="muted small-text">Only the office and administrators can change pupil details.</p>
      </Panel>
    );
  }

  return (
    <Panel
      title={title || 'Pupil'}
      onClose={onClose}
      footer={
        <>
          {!isNew && <ConfirmButton label="Remove from roll" confirmLabel="Yes, remove" onConfirm={remove} danger />}
          <span className="spacer" />
          <button type="button" className="btn ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="btn primary" onClick={save}>
            {isNew ? 'Add pupil' : 'Save changes'}
          </button>
        </>
      }
    >
      <div className="form-grid">
        <label className="field">
          <span className="field-label">First name</span>
          <input id="pupil-first" value={draft.firstName} onChange={(e) => set('firstName', e.target.value)} />
        </label>
        <label className="field">
          <span className="field-label">Last name</span>
          <input id="pupil-last" value={draft.lastName} onChange={(e) => set('lastName', e.target.value)} />
        </label>
        <label className="field">
          <span className="field-label">Year</span>
          <select id="pupil-year-edit" value={draft.year} onChange={(e) => changeYear(e.target.value)}>
            {[...JUNIOR_YEARS, ...SENIOR_YEARS].map((y) => (
              <option key={y}>{y}</option>
            ))}
          </select>
        </label>
        <label className="field">
          <span className="field-label">Registration group</span>
          <select id="pupil-group" value={draft.groupId} onChange={(e) => set('groupId', e.target.value)}>
            {regGroups.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name}
              </option>
            ))}
          </select>
        </label>
        <label className="field span-2">
          <span className="field-label">Boarding</span>
          <select id="pupil-boarding-edit" value={draft.boarding} onChange={(e) => changeBoarding(e.target.value as BoardingType)}>
            {(Object.keys(BOARDING_LABELS) as BoardingType[]).map((b) => (
              <option key={b} value={b}>
                {BOARDING_LABELS[b]}
              </option>
            ))}
          </select>
        </label>
      </div>
      {pupil && <TodayMarks pupil={pupil} />}

      <h3 className="sub-title">Usual journey home</h3>
      {draft.boarding === 'flexi' && <p className="muted small-text">Flexi boarders confirm each morning; set the nights they usually board.</p>}
      <div className="week-edit">
        {WEEKDAYS.map((d) => (
          <label className="field" key={d}>
            <span className="field-label">{DAY_NAMES[d]}</span>
            <TransportSelect id={`journey-${d}`} value={draft.journey[d]} onChange={(v) => setDraft((x) => ({ ...x, journey: { ...x.journey, [d]: v } }))} />
          </label>
        ))}
      </div>

      <label className="field">
        <span className="field-label">Notes for staff</span>
        <textarea id="pupil-notes" rows={3} value={draft.notes} onChange={(e) => set('notes', e.target.value)} />
      </label>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </Panel>
  );
}

function TodayMarks({ pupil }: { pupil: Pupil }) {
  const { data } = useApp();
  const date = currentSchoolDate(new Date());
  return (
    <>
      <TermAttendance pupil={pupil} />
      <h3 className="sub-title">Registers, {date === isoDate(new Date()) ? 'today' : 'last school day'}</h3>
      <dl className="week">
        {(['am', 'pm'] as const).map((s) => (
          <div key={s}>
            <dt>{SESSION_LABELS[s]}</dt>
            <dd>
              <MarkChip data={data} pupilId={pupil.id} date={date} session={s} />
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}

function TermAttendance({ pupil }: { pupil: Pupil }) {
  const { data } = useApp();
  const s = useMemo(() => pupilStats(data, { from: data.settings.termStart, to: currentSchoolDate(new Date()), departmentId: 'all' }, [pupil])[0], [data, pupil]);
  if (!s || !s.possible) return null;
  const value = percent(s.attended, s.possible);
  const low = value < data.settings.persistentBelow;
  return (
    <div className={`term-figure ${low ? 'low' : ''}`}>
      <span className="tile-figure">{value.toFixed(1)}%</span>
      <span className="muted small-text">
        attendance this term · {s.authorised} authorised and {s.unauthorised} unauthorised absent sessions · late {s.late} time{s.late === 1 ? '' : 's'}
      </span>
    </div>
  );
}

function WeekTable({ data, pupil }: { data: SchoolData; pupil: Pupil }) {
  return (
    <dl className="week">
      {WEEKDAYS.map((d) => (
        <div key={d}>
          <dt>{DAY_NAMES[d]}</dt>
          <dd>
            <JourneyTag data={data} id={pupil.journey[d]} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

/* ---------------- Groups ---------------- */

export function GroupsView() {
  const { data } = useApp();
  const [openId, setOpenId] = useState<string | null>(null);
  const open = data.groups.find((g) => g.id === openId) ?? null;
  const yearOrder = [...JUNIOR_YEARS, ...SENIOR_YEARS];

  const card = (g: Group) => {
    const pupils = groupPupils(data, g);
    const boarders = pupils.filter((p) => p.boarding !== 'none').length;
    return (
      <button type="button" className="group-card" key={g.id} onClick={() => setOpenId(g.id)}>
        <span className="group-name">{g.name}</span>
        <span className="group-count mono">{pupils.length}</span>
        {g.kind === 'activity' && <span className="group-tutor muted">{tutorNames(data, g) || 'No leader set'}</span>}
        <span className="group-meta">{boarders > 0 ? `${boarders} boarder${boarders === 1 ? '' : 's'}` : 'All day pupils'}</span>
      </button>
    );
  };

  return (
    <div className="stack">
      <PageHeader title="Groups" summary="Registration groups take the morning and afternoon registers. Activity groups can mix pupils from both schools." />
      {data.departments.map((d) => (
        <section key={d.id} className="stack-tight">
          <h2 className="section-title">{d.name}</h2>
          <div className="group-grid">
            {data.groups
              .filter((g) => g.kind === 'registration' && g.departmentId === d.id)
              .sort((a, b) => yearOrder.indexOf(a.name) - yearOrder.indexOf(b.name) || a.name.localeCompare(b.name))
              .map(card)}
          </div>
        </section>
      ))}
      <section className="stack-tight">
        <h2 className="section-title">Activities</h2>
        <div className="group-grid">{data.groups.filter((g) => g.kind === 'activity').map(card)}</div>
      </section>

      {open && (
        <Panel title={open.name} onClose={() => setOpenId(null)}>
          <p className="muted">
            {open.kind === 'activity' && `${tutorNames(data, open) || 'No leader set'} · `}
            {groupPupils(data, open).length} pupils
          </p>
          <ul className="roster">
            {groupPupils(data, open).map((p) => (
              <li key={p.id}>
                <Avatar name={fullName(p)} small />
                <span className="roster-name">
                  {p.firstName} {p.lastName}
                </span>
                {open.kind === 'activity' && <span className="mono muted">{p.year}</span>}
                <BoardingPill type={p.boarding} />
              </li>
            ))}
          </ul>
        </Panel>
      )}
    </div>
  );
}

/* ---------------- Staff ---------------- */

export function StaffView() {
  const { data } = useApp();
  return (
    <div className="stack">
      <PageHeader title="Staff" summary="Each person's roles decide what they can see and change." />
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col" className="hide-sm">Job</th>
              <th scope="col">Roles</th>
              <th scope="col" className="hide-sm">Activities</th>
            </tr>
          </thead>
          <tbody>
            {data.staff.map((s) => (
              <tr key={s.id}>
                <td>
                  <span className="row-static">
                    <Avatar name={`${s.firstName} ${s.lastName}`} small />
                    <span>
                      <span className="strong">
                        {s.title} {s.firstName} {s.lastName}
                      </span>
                      <span className="block muted small-text">{s.email}</span>
                    </span>
                  </span>
                </td>
                <td className="hide-sm">{s.jobTitle}</td>
                <td>
                  <span className="pills">
                    {s.roles.map((r) => (
                      <span key={r} className={`pill role-${r}`}>
                        {ROLE_LABELS[r]}
                      </span>
                    ))}
                  </span>
                </td>
                <td className="hide-sm">
                  {data.groups
                    .filter((g) => g.tutorIds.includes(s.id))
                    .map((g) => g.name)
                    .join(', ') || <span className="muted">None</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="muted small-text">In the finished system, staff accounts come from the school's Google Workspace, and the IT team approves the app.</p>
    </div>
  );
}

/* ---------------- Setup ---------------- */

export function SetupView() {
  const { data, update, toast } = useApp();
  const [newOption, setNewOption] = useState('');
  const [newKind, setNewKind] = useState<TransportKind>('pickup');
  const [newReason, setNewReason] = useState('');

  const usage = (id: string) => data.pupils.filter((p) => WEEKDAYS.some((d) => p.journey[d] === id)).length;
  const setSetting = <K extends keyof SchoolData['settings']>(key: K, value: SchoolData['settings'][K]) =>
    update((d) => ({ ...d, settings: { ...d.settings, [key]: value } }));

  const setDeadline = (deptId: string, key: 'amDeadline' | 'pmDeadline', value: string) => {
    update((d) => ({ ...d, departments: d.departments.map((x) => (x.id === deptId ? { ...x, [key]: value } : x)) }));
  };

  const addOption = () => {
    const label = newOption.trim();
    if (!label) return;
    const id = slug(label);
    if (data.transport.some((t) => t.id === id)) {
      toast(`"${label}" is already an option`);
      return;
    }
    update((d) => ({ ...d, transport: [...d.transport, { id, label, kind: newKind }] }));
    setNewOption('');
    toast(`Added ${label}`);
  };

  const renameOption = (id: string, label: string) => update((d) => ({ ...d, transport: d.transport.map((t) => (t.id === id ? { ...t, label } : t)) }));
  const removeOption = (id: string) => update((d) => ({ ...d, transport: d.transport.filter((t) => t.id !== id) }));

  const setReason = (id: string, change: Partial<AbsenceReason>) => update((d) => ({ ...d, reasons: d.reasons.map((r) => (r.id === id ? { ...r, ...change } : r)) }));
  const addReason = () => {
    const label = newReason.trim();
    if (!label) return;
    const id = slug(label);
    if (data.reasons.some((r) => r.id === id)) {
      toast(`"${label}" is already a reason`);
      return;
    }
    update((d) => ({ ...d, reasons: [...d.reasons, { id, label, category: 'authorised', check: true, note: '' }] }));
    setNewReason('');
    toast(`Added ${label}`);
  };

  const kinds: TransportKind[] = ['pickup', 'bus', 'dropoff', 'boarding', 'absent'];
  const categories = Object.keys(CATEGORY_LABELS) as Category[];
  const toCheck = data.reasons.filter((r) => r.check).length;

  return (
    <div className="stack">
      <PageHeader title="Setup" summary="Changes save as you make them." />

      <section className="card">
        <h2 className="section-title">Register deadlines and follow-up</h2>
        <div className="deadline-grid">
          {data.departments.map((dept) => (
            <fieldset key={dept.id} className="deadline">
              <legend>{dept.name}</legend>
              <label className="field">
                <span className="field-label">Morning closes</span>
                <input id={`am-${dept.id}`} type="time" value={dept.amDeadline} onChange={(e) => setDeadline(dept.id, 'amDeadline', e.target.value)} />
              </label>
              <label className="field">
                <span className="field-label">Afternoon closes</span>
                <input id={`pm-${dept.id}`} type="time" value={dept.pmDeadline} onChange={(e) => setDeadline(dept.id, 'pmDeadline', e.target.value)} />
              </label>
            </fieldset>
          ))}
        </div>
        <div className="settings-grid">
          <label className="field">
            <span className="field-label">If home has not been reached by</span>
            <input id="escalate-at" type="time" value={data.settings.escalateAt} onChange={(e) => setSetting('escalateAt', e.target.value)} />
            <span className="muted small-text">the absence is flagged to the head of the pupil's school.</span>
          </label>
          <label className="field">
            <span className="field-label">This term started on</span>
            <input id="term-start" type="date" value={data.settings.termStart} onChange={(e) => e.target.value && setSetting('termStart', e.target.value)} />
            <span className="muted small-text">Holidays left out of attendance: {data.settings.holidays.map((h) => h.name).join(', ') || 'none'}.</span>
          </label>
          <label className="field">
            <span className="field-label">Persistent absence: attendance below (%)</span>
            <input id="persistent-below" type="number" min={50} max={100} value={data.settings.persistentBelow} onChange={(e) => setSetting('persistentBelow', Number(e.target.value) || 90)} />
          </label>
          <label className="field">
            <span className="field-label">Evening roll call in the castle, usually at</span>
            <input id="rollcall-at" type="time" value={data.settings.rollCallAt} onChange={(e) => setSetting('rollCallAt', e.target.value)} />
          </label>
        </div>
      </section>

      <section className="card">
        <h2 className="section-title">Journey home options</h2>
        <p className="muted small-text">Each option produces its own home-time list. An option in use can be renamed but not removed.</p>
        <div className="option-columns">
          {kinds.map((k) => (
            <div key={k} className="option-group">
              <h3 className="sub-title">{TRANSPORT_KIND_LABELS[k]}</h3>
              <ul className="option-list">
                {data.transport
                  .filter((t) => t.kind === k)
                  .map((t) => {
                    const used = usage(t.id);
                    const fixed = k === 'boarding' || k === 'absent';
                    return (
                      <li key={t.id}>
                        <input id={`opt-${t.id}`} aria-label={`Name of ${t.label}`} value={t.label} disabled={fixed} onChange={(e) => renameOption(t.id, e.target.value)} />
                        <span className="muted small-text mono" title="Pupils using this in their usual week">
                          {used}
                        </span>
                        {!fixed && (
                          <button type="button" className="btn ghost small" disabled={used > 0} onClick={() => removeOption(t.id)} title={used > 0 ? 'In use by pupils' : 'Remove'}>
                            Remove
                          </button>
                        )}
                      </li>
                    );
                  })}
              </ul>
            </div>
          ))}
        </div>
        <form
          className="inline-form"
          onSubmit={(e) => {
            e.preventDefault();
            addOption();
          }}
        >
          <label className="field grow">
            <span className="field-label">New option</span>
            <input id="new-option" value={newOption} placeholder="For example Bus - West" onChange={(e) => setNewOption(e.target.value)} />
          </label>
          <label className="field">
            <span className="field-label">Type</span>
            <select id="new-option-kind" value={newKind} onChange={(e) => setNewKind(e.target.value as TransportKind)}>
              {(['pickup', 'bus', 'dropoff'] as TransportKind[]).map((k) => (
                <option key={k} value={k}>
                  {TRANSPORT_KIND_LABELS[k]}
                </option>
              ))}
            </select>
          </label>
          <button type="submit" className="btn primary">
            Add option
          </button>
        </form>
      </section>

      <section className="card">
        <div className="card-head">
          <h2 className="section-title">Absence reasons</h2>
          {toCheck > 0 && <span className="pill warn">{toCheck} to confirm</span>}
        </div>
        <p className="muted small-text">Each reason counts in one Scottish attendance category. Untick "To confirm" once the office has agreed it.</p>
        <div className="table-wrap">
          <table className="table compact">
            <thead>
              <tr>
                <th scope="col">Reason</th>
                <th scope="col">Counts as</th>
                <th scope="col">To confirm</th>
                <th scope="col" className="hide-sm">Note</th>
              </tr>
            </thead>
            <tbody>
              {data.reasons.map((r) => (
                <tr key={r.id} className={r.check ? 'flag-row' : undefined}>
                  <td className="strong">{r.label}</td>
                  <td>
                    <select id={`cat-${r.id}`} aria-label={`Category for ${r.label}`} value={r.category} onChange={(e) => setReason(r.id, { category: e.target.value as Category })}>
                      {categories.map((c) => (
                        <option key={c} value={c}>
                          {CATEGORY_LABELS[c]}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <input id={`check-${r.id}`} type="checkbox" aria-label={`${r.label} still to confirm`} checked={r.check} onChange={(e) => setReason(r.id, { check: e.target.checked })} />
                  </td>
                  <td className="hide-sm muted small-text">{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <form
          className="inline-form"
          onSubmit={(e) => {
            e.preventDefault();
            addReason();
          }}
        >
          <label className="field grow">
            <span className="field-label">New reason</span>
            <input id="new-reason" value={newReason} placeholder="For example Interview" onChange={(e) => setNewReason(e.target.value)} />
          </label>
          <button type="submit" className="btn primary">
            Add reason
          </button>
        </form>
      </section>
    </div>
  );
}

/* ---------------- Import and export ---------------- */

const SAMPLE_CSV = `first_name,last_name,year,group,boarding,mon,tue,wed,thu,fri,notes
Morven,Strachan,P4,P4,,Bus - North,Bus - North,PU 5pm,Bus - North,Bus - North,
Lachlan,Birnie,S2,S2,flexi,Boarding,Bus - Deeside,Boarding,Bus - Deeside,Bus - Deeside,Plays bagpipes`;

export function DataView() {
  const { data, update, replace, toast } = useApp();
  const [text, setText] = useState('');
  const [preview, setPreview] = useState<ImportResult | null>(null);
  const exported = useMemo(() => exportPupils(data), [data]);

  const check = (csv: string) => {
    setText(csv);
    setPreview(csv.trim() ? importPupils(csv, data) : null);
  };

  const onFile = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => check(String(reader.result ?? ''));
    reader.readAsText(file);
  };

  const apply = () => {
    if (!preview) return;
    update((d) => ({ ...d, pupils: preview.pupils, groups: [...d.groups, ...preview.newGroups] }));
    toast(`Imported: ${preview.added} added, ${preview.updated} updated`);
    setPreview(null);
    setText('');
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(exported);
      toast('Copied the pupil list');
    } catch {
      const el = document.getElementById('export-text') as HTMLTextAreaElement | null;
      el?.focus();
      el?.select();
      toast('Press Ctrl+C or Cmd+C to copy the selected text');
    }
  };

  return (
    <div className="stack">
      <PageHeader title="Import and export" summary="Bring a pupil list in from a spreadsheet, or take it out to Google Sheets." />

      <section className="card">
        <h2 className="section-title">Import pupils</h2>
        <p className="muted small-text">
          Save the spreadsheet as CSV with these columns: <span className="mono">first_name, last_name, year, group, boarding, mon to fri, notes</span>. Pupils already on the roll (same name and year) are updated; everyone else is added.
        </p>
        <div className="import-row">
          <label className="btn">
            Choose CSV file
            <input id="import-file" type="file" accept=".csv,text/csv" className="visually-hidden" onChange={(e) => onFile(e.target.files?.[0])} />
          </label>
          <button type="button" className="btn ghost" onClick={() => check(SAMPLE_CSV)}>
            Try a sample
          </button>
        </div>
        <label className="field">
          <span className="field-label">Or paste CSV</span>
          <textarea id="import-text" rows={5} className="mono" value={text} onChange={(e) => check(e.target.value)} />
        </label>
        {preview && (
          <div className="preview" aria-live="polite">
            <p>
              <strong>{preview.added}</strong> to add, <strong>{preview.updated}</strong> to update
              {preview.newGroups.length > 0 && <>, and new groups: {preview.newGroups.map((g) => g.name).join(', ')}</>}.
            </p>
            {preview.errors.length > 0 && (
              <div className="error-list">
                <p className="strong">These rows will be skipped:</p>
                <ul>
                  {preview.errors.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </div>
            )}
            <button type="button" className="btn primary" disabled={preview.added + preview.updated === 0} onClick={apply}>
              Import {preview.added + preview.updated} pupil{preview.added + preview.updated === 1 ? '' : 's'}
            </button>
          </div>
        )}
      </section>

      <section className="card">
        <div className="card-head">
          <h2 className="section-title">Export pupils</h2>
          <button type="button" className="btn" onClick={copy}>
            Copy CSV
          </button>
        </div>
        <p className="muted small-text">Copy and paste into Google Sheets; it splits into columns automatically.</p>
        <textarea id="export-text" rows={8} className="mono" readOnly value={exported} />
      </section>

      <section className="card">
        <h2 className="section-title">Demo data</h2>
        <p className="muted small-text">Put the invented school back as it started, undoing every change made in this browser.</p>
        <ConfirmButton
          label="Reset demo data"
          confirmLabel="Yes, reset everything"
          danger
          onConfirm={() => {
            replace(buildSeed());
            toast('Demo data reset');
          }}
        />
      </section>
    </div>
  );
}
