import { useMemo, useState } from 'react';
import { useApp } from './App';
import { EVENT_KINDS, deleteEvent, eventSessions, homeLists, journeyChanges, saveEvent } from './dayplan';
import { JourneySelect, PupilPicker } from './registerViews';
import { SESSION_LABELS, currentSchoolDate, effectiveJourney, formatDate, hhmm, setDayJourney } from './registers';
import { EventKind, Pupil, SchoolData, SchoolEvent, TRANSPORT_KIND_LABELS, TransportKind, fullName } from './types';
import { Avatar, ConfirmButton, PageHeader, Panel } from './ui';

function staffName(data: SchoolData, id: string) {
  const s = data.staff.find((x) => x.id === id);
  return s ? `${s.title} ${s.lastName}` : '';
}

export function DaySheetView() {
  const { data, can } = useApp();
  const [date, setDate] = useState(() => currentSchoolDate(new Date()));
  const [editing, setEditing] = useState<SchoolEvent | 'new' | null>(null);
  const [changing, setChanging] = useState(false);
  const canEdit = can('office');

  const events = data.events.filter((e) => e.date === date).sort((a, b) => a.start.localeCompare(b.start));
  const lists = useMemo(() => homeLists(data, date), [data, date]);
  const changes = useMemo(() => journeyChanges(data, date), [data, date]);
  const label = (id: string) => data.transport.find((t) => t.id === id)?.label ?? 'Not set';

  const kinds: TransportKind[] = ['pickup', 'bus', 'dropoff', 'boarding', 'absent'];
  const totals = kinds.map((k) => ({ k, n: lists.filter((l) => l.kind === k).reduce((sum, l) => sum + l.pupils.length, 0) }));

  return (
    <div className="stack">
      <PageHeader
        title="Day sheet"
        summary={`${formatDate(date)}. What is on, and how everyone gets home.`}
        actions={
          <label className="field date-field">
            <span className="field-label">Day</span>
            <input id="sheet-date" type="date" value={date} onChange={(e) => e.target.value && setDate(e.target.value)} />
          </label>
        }
      />

      <section className="card">
        <div className="card-head">
          <h2 className="section-title">Events</h2>
          {canEdit && (
            <button type="button" className="btn primary" onClick={() => setEditing('new')}>
              Add event
            </button>
          )}
        </div>
        {events.length === 0 ? (
          <p className="empty-note">Nothing on this day.</p>
        ) : (
          <ul className="event-list">
            {events.map((e) => {
              const sessions = eventSessions(e);
              return (
                <li key={e.id}>
                  <button type="button" className="event-row" onClick={() => canEdit && setEditing(e)} disabled={!canEdit}>
                    <span className="event-time mono">
                      {e.start}
                      {e.end && <span className="muted">–{e.end}</span>}
                    </span>
                    <span className="event-main">
                      <span className="strong">{e.title}</span>
                      <span className="muted small-text">
                        {EVENT_KINDS[e.kind].label} · {e.pupilIds.length} pupil{e.pupilIds.length === 1 ? '' : 's'}
                        {e.offSite ? ` · off site, ${sessions.map((s) => SESSION_LABELS[s].toLowerCase()).join(' and ')} register${sessions.length > 1 ? 's' : ''} filled in` : ' · in school'}
                        {e.collectedFromEvent && ' · collected from the event'}
                      </span>
                    </span>
                    <span className={`pill ${e.offSite ? 'event off-site' : 'event'}`}>{e.offSite ? 'Off site' : 'In school'}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="stack-tight">
        <div className="card-head">
          <h2 className="section-title">Home time</h2>
          {canEdit && (
            <button type="button" className="btn" onClick={() => setChanging(true)}>
              Change a journey
            </button>
          )}
        </div>
        <div className="home-totals">
          {totals.map(({ k, n }) => (
            <span key={k} className={`journey journey-${k}`}>
              {TRANSPORT_KIND_LABELS[k]} <strong>{n}</strong>
            </span>
          ))}
        </div>
        <p className="muted small-text">Built from today's registers. Buses keep their own registration; these lists are for information.</p>
        {kinds.map((k) => {
          const group = lists.filter((l) => l.kind === k && l.pupils.length > 0);
          if (!group.length) return null;
          return (
            <div key={k} className="stack-tight">
              <h3 className="sub-title">{TRANSPORT_KIND_LABELS[k]}</h3>
              <div className="home-grid">
                {group.map((l) => (
                  <HomeCard key={l.optionId} title={l.label} kind={l.kind} entries={l.pupils} />
                ))}
              </div>
            </div>
          );
        })}
      </section>

      <section className="card">
        <div className="card-head">
          <h2 className="section-title">Changed from usual</h2>
          <span className="muted">{changes.length}</span>
        </div>
        {changes.length === 0 ? (
          <p className="empty-note">Everyone is going home the usual way.</p>
        ) : (
          <div className="table-wrap">
            <table className="table compact">
              <thead>
                <tr>
                  <th scope="col">Pupil</th>
                  <th scope="col">Usually</th>
                  <th scope="col">Today</th>
                  <th scope="col" className="hide-sm">Changed by</th>
                </tr>
              </thead>
              <tbody>
                {changes.map((c) => (
                  <tr key={c.pupil.id}>
                    <td>
                      <span className="strong">{fullName(c.pupil)}</span> <span className="muted mono">{c.pupil.year}</span>
                    </td>
                    <td className="muted">{label(c.from)}</td>
                    <td className="strong">{label(c.to)}</td>
                    <td className="hide-sm muted">{staffName(data, c.by)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {editing && <EventPanel event={editing === 'new' ? null : editing} date={date} onClose={() => setEditing(null)} />}
      {changing && <ChangeJourneyPanel date={date} onClose={() => setChanging(false)} />}
    </div>
  );
}

function HomeCard({ title, kind, entries }: { title: string; kind: TransportKind; entries: { pupil: Pupil; changed: boolean }[] }) {
  const { toast } = useApp();
  const copy = async () => {
    const text = [title, ...entries.map((e) => `${fullName(e.pupil)} (${e.pupil.year})`)].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      toast(`Copied the ${title} list`);
    } catch {
      toast('Copying is not available here');
    }
  };
  return (
    <section className={`home-card kind-${kind}`}>
      <div className="home-card-head">
        <span className={`journey journey-${kind} strong`}>{title}</span>
        <span className="home-count mono">{entries.length}</span>
      </div>
      <ul className="home-names">
        {entries.map(({ pupil, changed }) => (
          <li key={pupil.id}>
            <span>
              {pupil.lastName}, {pupil.firstName}
            </span>
            <span className="mono muted">{pupil.year}</span>
            {changed && <span className="pill warn tiny">Changed</span>}
          </li>
        ))}
      </ul>
      <button type="button" className="btn ghost small" onClick={copy}>
        Copy list
      </button>
    </section>
  );
}

function ChangeJourneyPanel({ date, onClose }: { date: string; onClose: () => void }) {
  const { data, update, user, toast } = useApp();
  const [pupilId, setPupilId] = useState('');
  const pupil = data.pupils.find((p) => p.id === pupilId);
  const [journey, setJourney] = useState('');
  const current = pupil ? effectiveJourney(data, pupil, date).id : '';

  const save = () => {
    if (!pupil || !journey) return;
    update((d) => setDayJourney(d, pupil.id, date, journey, user.id, `${date}T${hhmm(new Date())}:00`));
    toast(`${fullName(pupil)}: ${data.transport.find((t) => t.id === journey)?.label} today`);
    onClose();
  };

  return (
    <Panel
      title="Change a journey home"
      onClose={onClose}
      footer={
        <>
          <span className="spacer" />
          <button type="button" className="btn ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="btn primary" disabled={!pupil || !journey} onClick={save}>
            Save for {formatDate(date)}
          </button>
        </>
      }
    >
      <p className="muted small-text">For when home gets in touch. The change applies to this day only.</p>
      <PupilPicker
        value={pupilId}
        onChange={(id) => {
          setPupilId(id);
          const p = data.pupils.find((x) => x.id === id);
          setJourney(p ? effectiveJourney(data, p, date).id : '');
        }}
      />
      {pupil && (
        <label className="field">
          <span className="field-label">Going home</span>
          <JourneySelect id="change-journey" value={journey || current} boarder={pupil.boarding !== 'none'} onChange={setJourney} />
        </label>
      )}
    </Panel>
  );
}

function blankEvent(date: string, by: string): SchoolEvent {
  return { id: '', title: '', kind: 'fixture', date, start: '13:00', end: '16:00', offSite: true, reasonId: 'fixture', collectedFromEvent: false, pupilIds: [], createdBy: by };
}

function EventPanel({ event, date, onClose }: { event: SchoolEvent | null; date: string; onClose: () => void }) {
  const { data, update, user, toast } = useApp();
  const [draft, setDraft] = useState<SchoolEvent>(() => (event ? { ...event, pupilIds: [...event.pupilIds] } : blankEvent(date, user.id)));
  const [groupId, setGroupId] = useState('');
  const [error, setError] = useState('');
  const set = <K extends keyof SchoolEvent>(key: K, value: SchoolEvent[K]) => setDraft((d) => ({ ...d, [key]: value }));
  const stamp = () => `${draft.date}T${hhmm(new Date())}:00`;

  const changeKind = (kind: EventKind) => {
    const defaults = EVENT_KINDS[kind];
    setDraft((d) => ({ ...d, kind, offSite: defaults.offSite, reasonId: defaults.reasonId, collectedFromEvent: defaults.offSite && d.collectedFromEvent }));
  };

  const addPupils = (ids: string[]) => setDraft((d) => ({ ...d, pupilIds: [...new Set([...d.pupilIds, ...ids])] }));
  const addGroup = () => {
    const g = data.groups.find((x) => x.id === groupId);
    if (!g) return;
    addPupils(g.kind === 'registration' ? data.pupils.filter((p) => p.groupId === g.id).map((p) => p.id) : g.pupilIds);
    setGroupId('');
  };

  const save = () => {
    if (!draft.title.trim()) return setError('Give the event a name.');
    if (!draft.pupilIds.length) return setError('Add at least one pupil.');
    if (draft.end && draft.end < draft.start) return setError('The end time must be after the start time.');
    const saved = { ...draft, title: draft.title.trim(), id: draft.id || `ev-${Date.now()}`, reasonId: draft.offSite ? draft.reasonId : null, collectedFromEvent: draft.offSite && draft.collectedFromEvent };
    update((d) => saveEvent(d, saved, user.id, stamp()));
    toast(event ? `Saved ${saved.title}` : `Added ${saved.title}`);
    onClose();
  };

  const remove = () => {
    if (!event) return;
    update((d) => deleteEvent(d, event.id, user.id, stamp()));
    toast(`Removed ${event.title}`);
    onClose();
  };

  const sessions = eventSessions(draft);
  const pupils = draft.pupilIds.map((id) => data.pupils.find((p) => p.id === id)).filter((p): p is Pupil => !!p);

  return (
    <Panel
      title={event ? event.title : 'Add event'}
      onClose={onClose}
      footer={
        <>
          {event && <ConfirmButton label="Remove event" confirmLabel="Yes, remove" onConfirm={remove} danger />}
          <span className="spacer" />
          <button type="button" className="btn ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="btn primary" onClick={save}>
            {event ? 'Save event' : 'Add event'}
          </button>
        </>
      }
    >
      <div className="form-grid">
        <label className="field span-2">
          <span className="field-label">Name</span>
          <input id="event-title" value={draft.title} placeholder="For example Rugby v Kinloch (away)" onChange={(e) => set('title', e.target.value)} />
        </label>
        <label className="field">
          <span className="field-label">Type</span>
          <select id="event-kind" value={draft.kind} onChange={(e) => changeKind(e.target.value as EventKind)}>
            {(Object.keys(EVENT_KINDS) as EventKind[]).map((k) => (
              <option key={k} value={k}>
                {EVENT_KINDS[k].label}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span className="field-label">Day</span>
          <input id="event-date" type="date" value={draft.date} onChange={(e) => e.target.value && set('date', e.target.value)} />
        </label>
        <label className="field">
          <span className="field-label">{draft.offSite ? 'Leaves at' : 'Starts at'}</span>
          <input id="event-start" type="time" value={draft.start} onChange={(e) => set('start', e.target.value)} />
        </label>
        <label className="field">
          <span className="field-label">{draft.offSite ? 'Back at' : 'Ends at'}</span>
          <input id="event-end" type="time" value={draft.end} onChange={(e) => set('end', e.target.value)} />
        </label>
      </div>

      <label className="check">
        <input id="event-offsite" type="checkbox" checked={draft.offSite} onChange={(e) => set('offSite', e.target.checked)} />
        <span>Pupils leave school</span>
      </label>
      {draft.offSite && (
        <div className="call-form">
          <label className="field">
            <span className="field-label">Recorded on the register as</span>
            <select id="event-reason" value={draft.reasonId ?? ''} onChange={(e) => set('reasonId', e.target.value || null)}>
              {data.reasons
                .filter((r) => r.category === 'attendance')
                .map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.label}
                  </option>
                ))}
            </select>
          </label>
          <p className="muted small-text">
            {sessions.length
              ? `Fills the ${sessions.map((s) => SESSION_LABELS[s].toLowerCase()).join(' and ')} register${sessions.length > 1 ? 's' : ''} for these pupils, so teachers do not mark them absent.`
              : 'Set the times to see which registers it fills.'}
          </p>
          <label className="check">
            <input id="event-collected" type="checkbox" checked={draft.collectedFromEvent} onChange={(e) => set('collectedFromEvent', e.target.checked)} />
            <span>Pupils are collected from the event (journey home becomes PU Fixture/Event)</span>
          </label>
        </div>
      )}

      <h3 className="sub-title">Pupils ({pupils.length})</h3>
      <div className="inline-form">
        <label className="field grow">
          <span className="field-label">Add a whole group</span>
          <select id="event-group" value={groupId} onChange={(e) => setGroupId(e.target.value)}>
            <option value="">Choose a group</option>
            {data.groups.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name}
              </option>
            ))}
          </select>
        </label>
        <button type="button" className="btn" disabled={!groupId} onClick={addGroup}>
          Add group
        </button>
      </div>
      <PupilPicker value="" onChange={(id) => id && addPupils([id])} />
      {pupils.length > 0 && (
        <ul className="chip-list">
          {pupils.map((p) => (
            <li key={p.id} className="chip">
              <Avatar name={fullName(p)} small />
              <span>
                {fullName(p)} <span className="muted mono">{p.year}</span>
              </span>
              <button type="button" className="chip-remove" aria-label={`Remove ${fullName(p)}`} onClick={() => setDraft((d) => ({ ...d, pupilIds: d.pupilIds.filter((x) => x !== p.id) }))}>
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </Panel>
  );
}
