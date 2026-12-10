import { useEffect, useMemo, useState } from 'react';
import { useApp } from './App';
import { eventTag, eventsFor } from './dayplan';
import {
  FollowUp,
  MarkInput,
  RegisterStatus,
  SESSION_LABELS,
  Tone,
  currentSchoolDate,
  deadlineFor,
  describeMark,
  effectiveJourney,
  escalationContact,
  followUps,
  formatDate,
  hhmm,
  isEscalated,
  isoDate,
  markKey,
  markTone,
  pupilsInGroup,
  reasonOf,
  recordAdvanceAbsence,
  recordContact,
  registerKey,
  registerStatus,
  registrationGroups,
  resolveAbsence,
  schoolDaysBetween,
  sessionSummary,
  setDayJourney,
  signInLate,
  submitRegister,
  weekdayOf,
} from './registers';
import { CATEGORY_LABELS, CONTACT_LABELS, ContactOutcome, Group, MarkValue, Pupil, SchoolData, Session, TRANSPORT_KIND_LABELS, TransportKind, fullName } from './types';
import { Avatar, BoardingPill, PageHeader, Panel } from './ui';

/* ---------------- Shared bits ---------------- */

/** Re-renders every 30 seconds so deadlines and "overdue" stay current. */
export function useNow(): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);
  return now;
}

function staffName(data: SchoolData, id: string) {
  const s = data.staff.find((x) => x.id === id);
  return s ? `${s.title} ${s.lastName}` : 'Unknown';
}

function timeOf(iso: string) {
  return iso.slice(11, 16);
}

const STATUS_LABELS: Record<RegisterStatus, string> = {
  submitted: 'Submitted',
  open: 'Open',
  overdue: 'Overdue',
  upcoming: 'Not open yet',
};

export function StatusPill({ status }: { status: RegisterStatus }) {
  return <span className={`status status-${status}`}>{STATUS_LABELS[status]}</span>;
}

const TONE_LETTER: Record<Tone, string> = { present: '/', late: 'L', unexplained: '?', authorised: 'A', info: 'E', none: '' };

export function MarkChip({ data, pupilId, date, session }: { data: SchoolData; pupilId: string; date: string; session: Session }) {
  const mark = data.marks[markKey(date, session, pupilId)];
  const tone = markTone(data, mark);
  return (
    <span className={`mark-chip tone-${tone}`}>
      {tone !== 'none' && (
        <span className="mark-letter" aria-hidden="true">
          {TONE_LETTER[tone]}
        </span>
      )}
      {describeMark(data, mark)}
    </span>
  );
}

function DayAndSession({
  date,
  session,
  onDate,
  onSession,
}: {
  date: string;
  session: Session;
  onDate: (d: string) => void;
  onSession: (s: Session) => void;
}) {
  return (
    <div className="day-session">
      <label className="field">
        <span className="field-label">Day</span>
        <input id="register-date" type="date" value={date} onChange={(e) => e.target.value && onDate(e.target.value)} />
      </label>
      <div className="segmented" role="group" aria-label="Session">
        {(['am', 'pm'] as Session[]).map((s) => (
          <button key={s} type="button" className={s === session ? 'seg active' : 'seg'} aria-pressed={s === session} onClick={() => onSession(s)}>
            {SESSION_LABELS[s]}
          </button>
        ))}
      </div>
    </div>
  );
}

function defaultSession(now: Date): Session {
  return hhmm(now) >= '12:30' ? 'pm' : 'am';
}

/* ---------------- Registers list ---------------- */

export function RegistersView() {
  const { data, user } = useApp();
  const now = useNow();
  const [date, setDate] = useState(() => currentSchoolDate(new Date()));
  const [session, setSession] = useState<Session>(() => defaultSession(new Date()));
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  const groups = registrationGroups(data);
  const group = groups.find((g) => g.id === openGroup);
  // Registers are not assigned: whoever is with the group takes it. Groups this
  // person has taken in the last two weeks are listed first to save scrolling.
  const twoWeeksAgo = isoDate(new Date(now.getTime() - 14 * 864e5));
  const recentIds = new Set(
    Object.values(data.registers)
      .filter((r) => r.submittedBy === user.id && r.date >= twoWeeksAgo)
      .map((r) => r.groupId),
  );
  const recent = groups.filter((g) => recentIds.has(g.id));
  const departments = [...data.departments].sort((a, b) => Number(user.departmentIds.includes(b.id)) - Number(user.departmentIds.includes(a.id)));

  if (group) return <TakeRegister group={group} date={date} session={session} onDone={() => setOpenGroup(null)} />;

  const row = (g: Group) => {
    const status = registerStatus(data, g, date, session, now);
    const record = data.registers[registerKey(date, session, g.id)];
    const count = pupilsInGroup(data, g.id).length;
    return (
      <li key={g.id}>
        <button type="button" className="register-row" onClick={() => setOpenGroup(g.id)}>
          <span className="register-name">{g.name}</span>
          <span className="register-meta">
            <span>{count} pupils</span>
            <span className="muted">{record ? `Taken by ${staffName(data, record.submittedBy)} at ${timeOf(record.submittedAt)}` : `Closes at ${deadlineFor(data, g, session)}`}</span>
          </span>
          <StatusPill status={status} />
        </button>
      </li>
    );
  };

  const isSchoolDay = !!weekdayOf(date);

  return (
    <div className="stack">
      <PageHeader title="Registers" summary={`${SESSION_LABELS[session]} registers for ${formatDate(date)}.`} actions={<DayAndSession date={date} session={session} onDate={setDate} onSession={setSession} />} />
      {!isSchoolDay && <p className="notice">That day is a weekend. Choose a school day.</p>}
      {isSchoolDay && <p className="muted">Choose the group you are with.</p>}
      {isSchoolDay && recent.length > 0 && (
        <section className="stack-tight">
          <h2 className="section-title">You took these recently</h2>
          <ul className="register-list">{recent.map(row)}</ul>
        </section>
      )}
      {isSchoolDay &&
        departments.map((d) => (
          <section className="stack-tight" key={d.id}>
            <h2 className="section-title">{d.name}</h2>
            <ul className="register-list">{groups.filter((g) => g.departmentId === d.id).map(row)}</ul>
          </section>
        ))}
    </div>
  );
}

/* ---------------- Taking a register ---------------- */

/** Compact picker for today's journey home. Any pupil can board for a night; boarders see Boarding first. */
export function JourneySelect({ id, value, boarder, onChange }: { id: string; value: string; boarder: boolean; onChange: (v: string) => void }) {
  const { data } = useApp();
  const kinds: TransportKind[] = boarder ? ['boarding', 'pickup', 'bus', 'dropoff'] : ['pickup', 'bus', 'dropoff', 'boarding'];
  const kind = data.transport.find((t) => t.id === value)?.kind ?? 'pickup';
  return (
    <select id={id} className={`journey-select journey-${kind}`} value={value} onChange={(e) => onChange(e.target.value)}>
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

const SOURCES = ['Told by a classmate', 'Told by the pupil earlier', 'Note or message from home', 'Other'];

const MARK_BUTTONS: { value: MarkValue; label: string; letter: string }[] = [
  { value: 'present', label: 'Present', letter: '/' },
  { value: 'late', label: 'Late', letter: 'L' },
  { value: 'absent', label: 'Absent', letter: 'A' },
];

function TakeRegister({ group, date, session, onDone }: { group: Group; date: string; session: Session; onDone: () => void }) {
  const { data, update, user, can, toast } = useApp();
  const now = useNow();
  const asOffice = can('office');
  const pupils = pupilsInGroup(data, group.id);
  const record = data.registers[registerKey(date, session, group.id)];
  const status = registerStatus(data, group, date, session, now);
  const deadline = deadlineFor(data, group, session);

  const [drafts, setDrafts] = useState<Record<string, MarkInput | undefined>>(() => {
    const initial: Record<string, MarkInput | undefined> = {};
    for (const p of pupils) {
      const m = data.marks[markKey(date, session, p.id)];
      initial[p.id] = m ? { value: m.value, reasonId: m.reasonId, source: m.source, arrival: m.arrival } : undefined;
    }
    return initial;
  });
  // Today's journey home for each pupil, which the teacher can change on the register.
  const [journeys, setJourneys] = useState<Record<string, string>>(() => Object.fromEntries(pupils.map((p) => [p.id, effectiveJourney(data, p, date).id])));

  // Row colour: green present, amber late, red absent, purple away on a school activity.
  const rowState = (p: Pupil) => {
    const value = locked(p) ? data.marks[markKey(date, session, p.id)]?.value : drafts[p.id]?.value;
    if (!value) return '';
    const reasonId = locked(p) ? data.marks[markKey(date, session, p.id)]?.reasonId : drafts[p.id]?.reasonId;
    const reason = data.reasons.find((r) => r.id === reasonId);
    return value === 'absent' && reason?.category === 'attendance' ? 'is-away' : `is-${value}`;
  };
  const locked = (p: Pupil) => !asOffice && !!data.marks[markKey(date, session, p.id)]?.setByOffice;
  const unmarked = pupils.filter((p) => !locked(p) && !drafts[p.id]);
  const isToday = date === isoDate(now);
  const weekday = weekdayOf(date);

  const setValue = (p: Pupil, value: MarkValue) =>
    setDrafts((d) => ({
      ...d,
      [p.id]: {
        value,
        reasonId: value === 'absent' ? d[p.id]?.reasonId ?? null : null,
        source: value === 'absent' ? d[p.id]?.source ?? '' : '',
        arrival: value === 'late' ? d[p.id]?.arrival || (isToday ? hhmm(new Date()) : deadline) : '',
      },
    }));
  const patch = (p: Pupil, change: Partial<MarkInput>) => setDrafts((d) => ({ ...d, [p.id]: { ...d[p.id]!, ...change } }));

  const markRestPresent = () =>
    setDrafts((d) => {
      const next = { ...d };
      for (const p of pupils) if (!locked(p) && !next[p.id]) next[p.id] = { value: 'present', reasonId: null, source: '', arrival: '' };
      return next;
    });

  const submit = () => {
    const stamp = `${date}T${hhmm(new Date())}:00`;
    const toSave: Record<string, MarkInput> = {};
    for (const p of pupils) {
      const draft = drafts[p.id];
      if (draft && !locked(p)) toSave[p.id] = draft;
    }
    update((d) => {
      let next = submitRegister(d, group.id, date, session, toSave, user.id, stamp, asOffice);
      for (const p of pupils) {
        if (journeys[p.id] && journeys[p.id] !== effectiveJourney(next, p, date).id) next = setDayJourney(next, p.id, date, journeys[p.id], user.id, stamp);
      }
      return next;
    });
    const toOffice = Object.values(toSave).filter((m) => m.value === 'absent').length;
    toast(record ? `Saved changes to ${group.name}` : `${group.name} submitted${toOffice ? `; ${toOffice} absence${toOffice === 1 ? '' : 's'} sent to the office` : ''}`);
    onDone();
  };

  const counts = useMemo(() => {
    const c = { present: 0, late: 0, absent: 0 };
    for (const p of pupils) {
      const v = locked(p) ? data.marks[markKey(date, session, p.id)]?.value : drafts[p.id]?.value;
      if (v) c[v]++;
    }
    return c;
  }, [drafts, pupils]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="stack register-screen">
      <div className="register-head">
        <button type="button" className="btn ghost small back" onClick={onDone}>
          ← All registers
        </button>
        <div className="register-title">
          <h1>
            {group.name} <span className="muted session-word">{SESSION_LABELS[session].toLowerCase()}</span>
          </h1>
          <StatusPill status={status} />
        </div>
        <p className="lede">
          {formatDate(date)} · closes at <span className="mono">{deadline}</span>
          {record && (
            <>
              {' '}
              · submitted by {staffName(data, record.submittedBy)} at <span className="mono">{timeOf(record.submittedAt)}</span>
            </>
          )}
        </p>
      </div>

      <div className="register-toolbar">
        <span className="tally">
          <span className="tally-item tone-present">{counts.present} present</span>
          <span className="tally-item tone-late">{counts.late} late</span>
          <span className="tally-item tone-unexplained">{counts.absent} absent</span>
        </span>
        <button type="button" className="btn" onClick={markRestPresent} disabled={unmarked.length === 0}>
          Mark everyone else present
        </button>
      </div>

      <ol className="register">
        {pupils.map((p) => {
          const saved = data.marks[markKey(date, session, p.id)];
          const draft = drafts[p.id];
          const isLocked = locked(p);
          const usual = weekday ? p.journey[weekday] : '';
          const journeyChanged = journeys[p.id] !== usual;
          return (
            <li key={p.id} className={`reg-row ${rowState(p)} ${isLocked ? 'is-locked' : ''}`}>
              <div className="reg-who">
                <Avatar name={fullName(p)} />
                <div className="reg-name-block">
                  <span className="reg-name">
                    {p.firstName} <strong>{p.lastName}</strong>
                  </span>
                  <span className="reg-tags">
                    <BoardingPill type={p.boarding} />
                    {eventsFor(data, p.id, date).map((e) => (
                      <span key={e.id} className={`pill event ${e.offSite ? 'off-site' : ''}`}>
                        {eventTag(e)}
                      </span>
                    ))}
                    {p.notes && <span className="muted small-text">{p.notes}</span>}
                  </span>
                </div>
              </div>

              {isLocked ? (
                <div className="reg-locked">
                  <MarkChip data={data} pupilId={p.id} date={date} session={session} />
                  <span className="muted small-text">Recorded by the office</span>
                </div>
              ) : (
                <div className="reg-controls">
                  <div className="mark-buttons" role="group" aria-label={`Mark for ${fullName(p)}`}>
                    {MARK_BUTTONS.map((b) => (
                      <button
                        key={b.value}
                        type="button"
                        className={`mark-btn mark-${b.value} ${draft?.value === b.value ? 'on' : ''}`}
                        aria-pressed={draft?.value === b.value}
                        onClick={() => setValue(p, b.value)}
                      >
                        <span className="mark-letter" aria-hidden="true">
                          {b.letter}
                        </span>
                        {b.label}
                      </button>
                    ))}
                  </div>

                  {draft?.value === 'late' && (
                    <label className="field inline-field">
                      <span className="field-label">Arrived</span>
                      <input id={`arrival-${p.id}`} type="time" value={draft.arrival} onChange={(e) => patch(p, { arrival: e.target.value })} />
                    </label>
                  )}

                  {draft?.value === 'absent' && (
                    <div className="absent-detail">
                      <label className="field">
                        <span className="field-label">Reason, if known</span>
                        <select id={`reason-${p.id}`} value={draft.reasonId ?? ''} onChange={(e) => patch(p, { reasonId: e.target.value || null, source: e.target.value ? draft.source || SOURCES[0] : '' })}>
                          <option value="">Not known: office to follow up</option>
                          {data.reasons
                            .filter((r) => r.category !== 'not-a-mark' && r.id !== 'unknown')
                            .map((r) => (
                              <option key={r.id} value={r.id}>
                                {r.label}
                              </option>
                            ))}
                        </select>
                      </label>
                      {draft.reasonId && !asOffice && (
                        <label className="field">
                          <span className="field-label">Who told you?</span>
                          <select id={`source-${p.id}`} value={draft.source} onChange={(e) => patch(p, { source: e.target.value })}>
                            {SOURCES.map((s) => (
                              <option key={s}>{s}</option>
                            ))}
                          </select>
                        </label>
                      )}
                    </div>
                  )}

                  {saved && saved.value === 'absent' && saved.reasonId && saved.reasonConfirmed && draft?.value === 'absent' && draft.reasonId === saved.reasonId && (
                    <span className="muted small-text">Reason confirmed by the office</span>
                  )}
                </div>
              )}

              {(isLocked ? saved?.value : draft?.value) !== 'absent' && (
                <div className="home-today">
                  <label className="field-label" htmlFor={`home-${p.id}`}>
                    {p.boarding === 'flexi' ? 'Tonight' : 'Home today'}
                  </label>
                  <JourneySelect id={`home-${p.id}`} value={journeys[p.id]} boarder={p.boarding !== 'none'} onChange={(v) => setJourneys((j) => ({ ...j, [p.id]: v }))} />
                  {journeyChanged && <span className="pill warn">Changed today</span>}
                </div>
              )}
            </li>
          );
        })}
      </ol>

      <div className="submit-bar">
        <div className="submit-inner">
          <span className="submit-note">{unmarked.length ? `${unmarked.length} still to mark` : 'Everyone is marked'}</span>
          <button type="button" className="btn primary big" disabled={unmarked.length > 0} onClick={submit}>
            {record ? 'Save changes' : 'Submit register'}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Office: attendance today ---------------- */

export function OfficeView() {
  const { data } = useApp();
  const now = useNow();
  const [date, setDate] = useState(() => currentSchoolDate(new Date()));
  const [session, setSession] = useState<Session>(() => defaultSession(new Date()));
  const [openPupil, setOpenPupil] = useState<string | null>(null);
  const [panel, setPanel] = useState<'advance' | 'late' | null>(null);

  const summary = sessionSummary(data, date, session);
  const groups = registrationGroups(data);
  const statuses = groups.map((g) => ({ g, status: registerStatus(data, g, date, session, now) }));
  const outstanding = statuses.filter((s) => s.status !== 'submitted');
  const list = followUps(data, date);
  const open = list.find((f) => f.pupil.id === openPupil) ?? null;

  const tiles: { key: keyof typeof summary; label: string; tone: Tone }[] = [
    { key: 'present', label: 'Present', tone: 'present' },
    { key: 'late', label: 'Late', tone: 'late' },
    { key: 'unexplained', label: 'Unexplained', tone: 'unexplained' },
    { key: 'authorised', label: 'Authorised absence', tone: 'authorised' },
    { key: 'away', label: 'Out on school activity', tone: 'info' },
    { key: 'notMarked', label: 'Not yet marked', tone: 'none' },
  ];

  return (
    <div className="stack">
      <PageHeader title="Attendance" summary={`${SESSION_LABELS[session]}, ${formatDate(date)}.`} actions={<DayAndSession date={date} session={session} onDate={setDate} onSession={setSession} />} />

      <div className="quick-actions">
        <button type="button" className="btn" onClick={() => setPanel('advance')}>
          Record an absence in advance
        </button>
        <button type="button" className="btn" onClick={() => setPanel('late')}>
          Sign in a late arrival
        </button>
      </div>

      <div className="tiles">
        {tiles.map((t) => (
          <div key={t.key} className={`tile tone-${t.tone} ${t.key === 'unexplained' && summary.unexplained > 0 ? 'alert' : ''}`}>
            <span className="tile-figure">{summary[t.key]}</span>
            <span className="tile-label">{t.label}</span>
          </div>
        ))}
      </div>

      <div className="office-grid">
        <section className="card">
          <div className="card-head">
            <h2 className="section-title">To follow up</h2>
            <span className="muted">{list.length}</span>
          </div>
          <p className="muted small-text">
            Absent with no confirmed reason. Phone home and record what you find. Not reached by <span className="mono">{data.settings.escalateAt}</span>: tell the head of school.
          </p>
          {list.length === 0 ? (
            <p className="empty-note">Nothing to follow up. Every absence has a confirmed reason.</p>
          ) : (
            <ul className="follow-list">
              {list.map((f) => (
                <FollowRow key={f.pupil.id} item={f} date={date} now={now} onOpen={() => setOpenPupil(f.pupil.id)} />
              ))}
            </ul>
          )}
        </section>

        <section className="card">
          <div className="card-head">
            <h2 className="section-title">Registers</h2>
            <span className="muted">
              {groups.length - outstanding.length} of {groups.length} in
            </span>
          </div>
          {outstanding.length === 0 ? (
            <p className="empty-note">All registers are in.</p>
          ) : (
            <ul className="missing-list">
              {outstanding.map(({ g, status }) => (
                <li key={g.id}>
                  <span className="strong">{g.name}</span>
                  <span className="muted">Closes {deadlineFor(data, g, session)}</span>
                  <StatusPill status={status} />
                </li>
              ))}
            </ul>
          )}
          <a className="small-text" href="#registers">
            Open any register
          </a>
        </section>
      </div>

      {open && <FollowUpPanel item={open} date={date} onClose={() => setOpenPupil(null)} />}
      {panel === 'advance' && <AdvanceAbsencePanel onClose={() => setPanel(null)} />}
      {panel === 'late' && <LateArrivalPanel date={date} onClose={() => setPanel(null)} />}
    </div>
  );
}

function FollowRow({ item, date, now, onOpen }: { item: FollowUp; date: string; now: Date; onOpen: () => void }) {
  const { data } = useApp();
  const escalate = isEscalated(data, item, date, now);
  const head = escalationContact(data, item.pupil);
  const suggested = item.suggested ? data.reasons.find((r) => r.id === item.suggested!.reasonId) : null;
  const last = item.contacts[item.contacts.length - 1];
  return (
    <li>
      <button type="button" className={`follow-row ${escalate ? 'escalate' : ''}`} onClick={onOpen}>
        <Avatar name={fullName(item.pupil)} small />
        <span className="follow-main">
          <span className="strong">
            {item.pupil.firstName} {item.pupil.lastName} <span className="muted mono">{item.pupil.year}</span>
          </span>
          <span className="small-text muted">
            Absent {item.sessions.map((s) => SESSION_LABELS[s].toLowerCase()).join(' and ')}
            {suggested && ` · ${suggested.label}? (${item.suggested!.source.toLowerCase()})`}
            {last && ` · ${CONTACT_LABELS[last.outcome]} at ${timeOf(last.at)}`}
          </span>
        </span>
        {escalate && head ? (
          <span className="pill bad">
            Tell {head.title} {head.lastName}
          </span>
        ) : suggested ? (
          <span className="pill warn">Confirm</span>
        ) : (
          <span className="pill neutral">Phone home</span>
        )}
      </button>
    </li>
  );
}

function FollowUpPanel({ item, date, onClose }: { item: FollowUp; date: string; onClose: () => void }) {
  const { data, update, user, toast } = useApp();
  const [outcome, setOutcome] = useState<ContactOutcome>('reached');
  const [note, setNote] = useState('');
  const [reasonId, setReasonId] = useState(item.suggested?.reasonId ?? '');
  const pupil = item.pupil;
  const group = data.groups.find((g) => g.id === pupil.groupId);
  const head = escalationContact(data, pupil);
  const nowStamp = () => `${date}T${hhmm(new Date())}:00`;

  const logCall = () => {
    update((d) => recordContact(d, pupil.id, date, outcome, note.trim(), user.id, nowStamp()));
    setNote('');
    toast(`Logged: ${CONTACT_LABELS[outcome].toLowerCase()}`);
  };

  const confirm = () => {
    if (!reasonId) return;
    update((d) => resolveAbsence(d, pupil.id, date, reasonId, user.id, nowStamp()));
    const reason = data.reasons.find((r) => r.id === reasonId);
    toast(`${fullName(pupil)}: ${reason?.label} recorded`);
    onClose();
  };

  const chosen = data.reasons.find((r) => r.id === reasonId);

  return (
    <Panel title={fullName(pupil)} onClose={onClose}>
      <div className="profile">
        <Avatar name={fullName(pupil)} large />
        <div>
          <div className="profile-name">{fullName(pupil)}</div>
          <div className="muted">{group && group.name !== pupil.year ? `${group.name} · ${pupil.year}` : pupil.year}</div>
          <BoardingPill type={pupil.boarding} />
        </div>
      </div>

      <h3 className="sub-title">{formatDate(date)}</h3>
      <dl className="week">
        {(['am', 'pm'] as Session[]).map((s) => (
          <div key={s}>
            <dt>{SESSION_LABELS[s]}</dt>
            <dd>
              <MarkChip data={data} pupilId={pupil.id} date={date} session={s} />
            </dd>
          </div>
        ))}
      </dl>
      {item.suggested && (
        <p className="notice">
          The register says <strong>{reasonOf(data, item.marks.find((m) => m.reasonId))?.label}</strong>, {item.suggested.source.toLowerCase()}. Check with home before confirming.
        </p>
      )}

      <h3 className="sub-title">Calls home</h3>
      {item.contacts.length === 0 ? (
        <p className="muted">No calls logged yet.</p>
      ) : (
        <ul className="contact-log">
          {item.contacts.map((c) => (
            <li key={c.id}>
              <span className="mono">{timeOf(c.at)}</span>
              <span>
                <strong>{CONTACT_LABELS[c.outcome]}</strong>
                {c.note && ` · ${c.note}`}
                <span className="muted"> · {staffName(data, c.by)}</span>
              </span>
            </li>
          ))}
        </ul>
      )}
      <div className="call-form">
        <div className="segmented" role="group" aria-label="Call outcome">
          {(Object.keys(CONTACT_LABELS) as ContactOutcome[]).map((o) => (
            <button key={o} type="button" className={o === outcome ? 'seg active' : 'seg'} aria-pressed={o === outcome} onClick={() => setOutcome(o)}>
              {CONTACT_LABELS[o]}
            </button>
          ))}
        </div>
        <label className="field">
          <span className="field-label">Note (optional)</span>
          <input id="call-note" value={note} placeholder="For example: Mum says she has a temperature" onChange={(e) => setNote(e.target.value)} />
        </label>
        <button type="button" className="btn" onClick={logCall}>
          Log call
        </button>
      </div>

      <h3 className="sub-title">Record the reason</h3>
      <div className="call-form">
        <label className="field">
          <span className="field-label">Reason</span>
          <select id="resolve-reason" value={reasonId} onChange={(e) => setReasonId(e.target.value)}>
            <option value="">Choose a reason</option>
            {data.reasons
              .filter((r) => r.category !== 'not-a-mark')
              .map((r) => (
                <option key={r.id} value={r.id}>
                  {r.label}
                </option>
              ))}
          </select>
        </label>
        {chosen && <p className="muted small-text">Counts as: {CATEGORY_LABELS[chosen.category]}</p>}
        <button type="button" className="btn primary" disabled={!reasonId} onClick={confirm}>
          Confirm reason
        </button>
      </div>
      {head && (
        <p className="muted small-text">
          If home cannot be reached by {data.settings.escalateAt}, tell {head.title} {head.firstName} {head.lastName}.
        </p>
      )}
    </Panel>
  );
}

/* ---------------- Office forms ---------------- */

export function PupilPicker({ value, onChange }: { value: string; onChange: (id: string) => void }) {
  const { data } = useApp();
  const [query, setQuery] = useState('');
  const selected = data.pupils.find((p) => p.id === value);
  const q = query.trim().toLowerCase();
  const matches = q ? data.pupils.filter((p) => fullName(p).toLowerCase().includes(q) || `${p.lastName} ${p.firstName}`.toLowerCase().includes(q)).slice(0, 6) : [];

  if (selected)
    return (
      <div className="picked">
        <Avatar name={fullName(selected)} small />
        <span className="strong">{fullName(selected)}</span>
        <span className="muted mono">{selected.year}</span>
        <button type="button" className="btn ghost small" onClick={() => onChange('')}>
          Change
        </button>
      </div>
    );
  return (
    <div className="picker">
      <label className="field">
        <span className="field-label">Pupil</span>
        <input id="pupil-pick" type="search" placeholder="Start typing a name" value={query} onChange={(e) => setQuery(e.target.value)} autoComplete="off" />
      </label>
      {matches.length > 0 && (
        <ul className="picker-list">
          {matches.map((p) => (
            <li key={p.id}>
              <button type="button" onClick={() => onChange(p.id)}>
                {fullName(p)} <span className="muted mono">{p.year}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function AdvanceAbsencePanel({ onClose }: { onClose: () => void }) {
  const { data, update, user, toast } = useApp();
  const today = currentSchoolDate(new Date());
  const [pupilId, setPupilId] = useState('');
  const [from, setFrom] = useState(today);
  const [to, setTo] = useState(today);
  const [sessions, setSessions] = useState<'both' | Session>('both');
  const [reasonId, setReasonId] = useState('');
  const [error, setError] = useState('');

  const save = () => {
    if (!pupilId || !reasonId) {
      setError('Choose a pupil and a reason.');
      return;
    }
    if (to < from) {
      setError('The last day must be on or after the first day.');
      return;
    }
    const list: Session[] = sessions === 'both' ? ['am', 'pm'] : [sessions];
    const count = schoolDaysBetween(from, to).length * list.length;
    update((d) => recordAdvanceAbsence(d, pupilId, from, to, list, reasonId, user.id, `${from}T${hhmm(new Date())}:00`).data);
    const pupil = data.pupils.find((p) => p.id === pupilId)!;
    toast(`Recorded for ${fullName(pupil)}${count ? `: ${count} session${count === 1 ? '' : 's'}` : ''}`);
    onClose();
  };

  return (
    <Panel
      title="Record an absence in advance"
      onClose={onClose}
      footer={
        <>
          <span className="spacer" />
          <button type="button" className="btn ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="btn primary" onClick={save}>
            Record absence
          </button>
        </>
      }
    >
      <p className="muted small-text">For when home gets in touch before registration. The register shows it already filled in, and teachers cannot change it.</p>
      <PupilPicker value={pupilId} onChange={setPupilId} />
      <div className="form-grid">
        <label className="field">
          <span className="field-label">From</span>
          <input id="adv-from" type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
        </label>
        <label className="field">
          <span className="field-label">To</span>
          <input id="adv-to" type="date" value={to} onChange={(e) => setTo(e.target.value)} />
        </label>
        <label className="field">
          <span className="field-label">Sessions</span>
          <select id="adv-sessions" value={sessions} onChange={(e) => setSessions(e.target.value as 'both' | Session)}>
            <option value="both">Whole day</option>
            <option value="am">Morning only</option>
            <option value="pm">Afternoon only</option>
          </select>
        </label>
        <label className="field">
          <span className="field-label">Reason</span>
          <select id="adv-reason" value={reasonId} onChange={(e) => setReasonId(e.target.value)}>
            <option value="">Choose a reason</option>
            {data.reasons
              .filter((r) => r.category !== 'not-a-mark')
              .map((r) => (
                <option key={r.id} value={r.id}>
                  {r.label}
                </option>
              ))}
          </select>
        </label>
      </div>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </Panel>
  );
}

function LateArrivalPanel({ date, onClose }: { date: string; onClose: () => void }) {
  const { data, update, user, toast } = useApp();
  const [pupilId, setPupilId] = useState('');
  const [arrival, setArrival] = useState(() => hhmm(new Date()));
  const [error, setError] = useState('');

  const save = () => {
    if (!pupilId) {
      setError('Choose a pupil.');
      return;
    }
    update((d) => signInLate(d, pupilId, date, arrival, user.id, `${date}T${arrival}:00`));
    const pupil = data.pupils.find((p) => p.id === pupilId)!;
    toast(`${fullName(pupil)} signed in at ${arrival}`);
    onClose();
  };

  return (
    <Panel
      title="Sign in a late arrival"
      onClose={onClose}
      footer={
        <>
          <span className="spacer" />
          <button type="button" className="btn ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="btn primary" onClick={save}>
            Sign in
          </button>
        </>
      }
    >
      <p className="muted small-text">The pupil's mark becomes Late with this arrival time, replacing any absence on the register.</p>
      <PupilPicker value={pupilId} onChange={setPupilId} />
      <label className="field">
        <span className="field-label">Arrived at</span>
        <input id="late-time" type="time" value={arrival} onChange={(e) => setArrival(e.target.value)} />
      </label>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </Panel>
  );
}
