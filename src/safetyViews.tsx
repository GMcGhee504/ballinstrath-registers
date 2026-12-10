import { useMemo, useState } from 'react';
import { useApp } from './App';
import { useNow } from './registerViews';
import { addMinutes, currentSchoolDate, formatDate, hhmm, isoDate } from './registers';
import {
  BoarderPlace,
  DAY_ENDS,
  eveningExpected,
  finishRollCall,
  fireExpected,
  isOverdue,
  latestRollCall,
  leaveSickBay,
  markFound,
  missing,
  signBackIn,
  signOut,
  startRollCall,
  toSickBay,
  tonightsBoarders,
  whereIs,
} from './safety';
import { BOARDING_LABELS, Pupil, RollCall, SchoolData, fullName } from './types';
import { Avatar, ConfirmButton, PageHeader, Panel } from './ui';

function staffName(data: SchoolData, id: string) {
  const s = data.staff.find((x) => x.id === id);
  return s ? `${s.title} ${s.lastName}` : '';
}

const PLACE_LABELS: Record<BoarderPlace, string> = { in: 'In the castle', 'signed-out': 'Signed out', 'sick-bay': 'Sick bay' };

/* ---------------- Castle ---------------- */

export function CastleView() {
  const { data, update, user, toast } = useApp();
  const now = useNow();
  const date = currentSchoolDate(now);
  const isToday = date === isoDate(now);
  const time = hhmm(now);
  const [signingOut, setSigningOut] = useState<Pupil | null>(null);
  const [rollCallId, setRollCallId] = useState<string | null>(null);

  const boarders = tonightsBoarders(data, date);
  const evening = latestRollCall(data, 'evening', date);
  const active = evening && !evening.finishedAt ? evening : null;
  const openCall = data.rollCalls.find((c) => c.id === (rollCallId ?? active?.id));
  if (openCall && !openCall.finishedAt) return <RollCallScreen call={openCall} onDone={() => setRollCallId(null)} />;

  const signedOut = data.signOuts.filter((s) => s.date === date && !s.returned);
  const returned = data.signOuts.filter((s) => s.date === date && s.returned);
  const sick = boarders.filter((b) => whereIs(data, b.pupil.id, date) === 'sick-bay');
  const count = (t: string) => boarders.filter((b) => (t === 'one-off' ? b.oneOff : !b.oneOff && b.pupil.boarding === t)).length;

  const start = () => {
    // The id is made here so the roll call can open straight away.
    const id = `rc-evening-${date}-${Date.now()}`;
    update((d) => startRollCall(d, 'evening', date, time, user.id, id).data);
    setRollCallId(id);
  };

  return (
    <div className="stack">
      <PageHeader title="Castle" summary={`${isToday ? 'Tonight' : formatDate(date)}: ${boarders.length} boarders. Evening roll call at about ${data.settings.rollCallAt}.`} />

      <div className="tiles">
        <div className="tile tone-none">
          <span className="tile-figure">{count('full')}</span>
          <span className="tile-label">Full-time</span>
        </div>
        <div className="tile tone-none">
          <span className="tile-figure">{count('weekly')}</span>
          <span className="tile-label">Weekly</span>
        </div>
        <div className="tile tone-none">
          <span className="tile-figure">{count('flexi')}</span>
          <span className="tile-label">Flexi, staying</span>
        </div>
        <div className="tile tone-none">
          <span className="tile-figure">{count('one-off')}</span>
          <span className="tile-label">One-off tonight</span>
        </div>
        <div className={`tile tone-late ${signedOut.some((s) => isOverdue(s, date, now)) ? 'alert' : ''}`}>
          <span className="tile-figure">{signedOut.length}</span>
          <span className="tile-label">Signed out now</span>
        </div>
        <div className="tile tone-authorised">
          <span className="tile-figure">{sick.length}</span>
          <span className="tile-label">Sick bay</span>
        </div>
      </div>

      <section className="card">
        <div className="card-head">
          <h2 className="section-title">Evening roll call</h2>
          <button type="button" className="btn primary" onClick={start} disabled={!boarders.length}>
            {evening ? 'Take it again' : 'Start roll call'}
          </button>
        </div>
        {evening?.finishedAt ? <RollCallSummary call={evening} /> : <p className="muted">Not taken yet tonight. {eveningExpected(data, date).length} boarders to check in.</p>}
      </section>

      {signedOut.length > 0 && (
        <section className="card">
          <h2 className="section-title">Signed out</h2>
          <ul className="follow-list">
            {signedOut.map((s) => {
              const p = data.pupils.find((x) => x.id === s.pupilId)!;
              const late = isOverdue(s, date, now);
              return (
                <li key={s.id} className={`signout-row ${late ? 'escalate' : ''}`}>
                  <Avatar name={fullName(p)} small />
                  <span className="follow-main">
                    <span className="strong">
                      {fullName(p)} <span className="muted mono">{p.year}</span>
                    </span>
                    <span className="small-text muted">
                      {s.destination} · out {s.out}, back by <span className="mono">{s.backBy}</span> · signed out by {staffName(data, s.by)}
                    </span>
                  </span>
                  {late && <span className="pill bad">Overdue</span>}
                  <button
                    type="button"
                    className="btn"
                    onClick={() => {
                      update((d) => signBackIn(d, p.id, date, hhmm(new Date())));
                      toast(`${p.firstName} is back`);
                    }}
                  >
                    Signed back in
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section className="card">
        <h2 className="section-title">Boarders tonight</h2>
        {boarders.length === 0 ? (
          <p className="empty-note">Nobody is boarding tonight.</p>
        ) : (
          <ul className="boarder-list">
            {boarders.map(({ pupil, oneOff }) => {
              const place = whereIs(data, pupil.id, date);
              return (
                <li key={pupil.id} className="boarder-row">
                  <Avatar name={fullName(pupil)} />
                  <span className="follow-main">
                    <span className="strong">
                      {pupil.firstName} {pupil.lastName} <span className="muted mono">{pupil.year}</span>
                    </span>
                    <span className="pills">
                      <span className={`pill ${oneOff ? 'warn' : `boarding-${pupil.boarding}`}`}>{oneOff ? 'One-off' : BOARDING_LABELS[pupil.boarding]}</span>
                      <span className={`pill place-${place}`}>{PLACE_LABELS[place]}</span>
                    </span>
                  </span>
                  <span className="boarder-actions">
                    {place === 'in' && (
                      <button type="button" className="btn small" onClick={() => setSigningOut(pupil)}>
                        Sign out
                      </button>
                    )}
                    {place !== 'signed-out' && (
                      <button
                        type="button"
                        className="btn small ghost"
                        onClick={() => {
                          if (place === 'sick-bay') {
                            update((d) => leaveSickBay(d, pupil.id, date));
                            toast(`${pupil.firstName} has left the sick bay`);
                          } else {
                            update((d) => toSickBay(d, pupil.id, date, hhmm(new Date()), user.id));
                            toast(`${pupil.firstName} is in the sick bay; the next register shows With Matron`);
                          }
                        }}
                      >
                        {place === 'sick-bay' ? 'Leave sick bay' : 'To sick bay'}
                      </button>
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
        <p className="muted small-text">Comes from today's registers: regular boarders, flexi boarders who said yes, and anyone set to Boarding for tonight. Pupils off school are not included.</p>
      </section>

      {returned.length > 0 && (
        <section className="card">
          <h2 className="section-title">Back from signing out today</h2>
          <ul className="contact-log">
            {returned.map((s) => {
              const p = data.pupils.find((x) => x.id === s.pupilId)!;
              return (
                <li key={s.id}>
                  <span className="mono">{s.returned}</span>
                  <span>
                    <strong>{fullName(p)}</strong> · {s.destination} · out {s.out}, due {s.backBy}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {signingOut && <SignOutPanel pupil={signingOut} date={date} onClose={() => setSigningOut(null)} />}
    </div>
  );
}

function SignOutPanel({ pupil, date, onClose }: { pupil: Pupil; date: string; onClose: () => void }) {
  const { update, user, toast } = useApp();
  const nowTime = hhmm(new Date());
  const [destination, setDestination] = useState('');
  const [out, setOut] = useState(nowTime);
  const [backBy, setBackBy] = useState(() => addMinutes(nowTime, 90));
  const [error, setError] = useState('');

  const save = () => {
    if (!destination.trim()) return setError('Say where they are going.');
    if (backBy <= out) return setError('The return time must be after they leave.');
    update((d) => signOut(d, pupil.id, date, out, backBy, destination.trim(), user.id));
    toast(`${pupil.firstName} signed out until ${backBy}`);
    onClose();
  };

  return (
    <Panel
      title={`Sign out ${pupil.firstName}`}
      onClose={onClose}
      footer={
        <>
          <span className="spacer" />
          <button type="button" className="btn ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="btn primary" onClick={save}>
            Sign out
          </button>
        </>
      }
    >
      <label className="field">
        <span className="field-label">Where to, and with whom</span>
        <input id="signout-where" value={destination} placeholder="For example Walk into town with Isla" onChange={(e) => setDestination(e.target.value)} />
      </label>
      <div className="form-grid">
        <label className="field">
          <span className="field-label">Leaving at</span>
          <input id="signout-out" type="time" value={out} onChange={(e) => setOut(e.target.value)} />
        </label>
        <label className="field">
          <span className="field-label">Back by</span>
          <input id="signout-back" type="time" value={backBy} onChange={(e) => setBackBy(e.target.value)} />
        </label>
      </div>
      <p className="muted small-text">They are flagged as overdue if they are not signed back in by then.</p>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </Panel>
  );
}

/* ---------------- Roll calls ---------------- */

function RollCallSummary({ call }: { call: RollCall }) {
  const { data } = useApp();
  const gone = missing(call);
  return (
    <div className="stack-tight">
      <p>
        Taken <span className="mono">{call.startedAt}</span> to <span className="mono">{call.finishedAt}</span> by {staffName(data, call.by)}: <strong>{call.found.length}</strong> of {call.expected.length} accounted for.
      </p>
      {gone.length > 0 && (
        <p className="notice bad-notice">
          Not found:{' '}
          {gone
            .map((id) => data.pupils.find((p) => p.id === id))
            .filter(Boolean)
            .map((p) => fullName(p!))
            .join(', ')}
        </p>
      )}
    </div>
  );
}

function RollCallScreen({ call, onDone }: { call: RollCall; onDone: () => void }) {
  const { data, update, toast } = useApp();
  const [query, setQuery] = useState('');
  const years = data.departments.flatMap((d) => d.years);
  const rows = useMemo(
    () =>
      call.expected
        .map((e) => ({ ...e, pupil: data.pupils.find((p) => p.id === e.pupilId) }))
        .filter((r): r is typeof r & { pupil: Pupil } => !!r.pupil)
        .sort((a, b) => years.indexOf(a.pupil.year) - years.indexOf(b.pupil.year) || a.pupil.lastName.localeCompare(b.pupil.lastName)),
    [call.expected, data.pupils], // eslint-disable-line react-hooks/exhaustive-deps
  );
  const q = query.trim().toLowerCase();
  const match = (p: Pupil) => !q || fullName(p).toLowerCase().includes(q) || p.year.toLowerCase() === q;
  const notFound = rows.filter((r) => !call.found.includes(r.pupilId) && match(r.pupil));
  const found = rows.filter((r) => call.found.includes(r.pupilId) && match(r.pupil));
  const left = call.expected.length - call.found.length;
  const pct = call.expected.length ? (call.found.length / call.expected.length) * 100 : 100;
  const signedOut = call.kind === 'evening' ? data.signOuts.filter((s) => s.date === call.date && !s.returned) : [];

  const finish = () => {
    update((d) => finishRollCall(d, call.id, hhmm(new Date())));
    toast(left ? `Roll call finished with ${left} not found` : 'Roll call finished: everyone accounted for');
    onDone();
  };

  return (
    <div className={`stack rollcall ${call.kind === 'fire' ? 'is-fire' : ''}`}>
      <div className="register-head">
        <h1>{call.kind === 'fire' ? 'Fire roll call' : 'Evening roll call'}</h1>
        <p className="lede">
          Started at <span className="mono">{call.startedAt}</span> by {staffName(data, call.by)}. Tap each pupil as you see them.
        </p>
      </div>

      <div className="progress-block" aria-live="polite">
        <div className="progress-numbers">
          <span className="tile-figure">{call.found.length}</span>
          <span className="muted">of {call.expected.length} accounted for</span>
          {left > 0 ? <span className="pill bad">{left} still to find</span> : <span className="pill good">Everyone found</span>}
        </div>
        <div className="progress-track">
          <span className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>

      {signedOut.length > 0 && (
        <p className="notice">
          Signed out, not expected: {signedOut.map((s) => `${fullName(data.pupils.find((p) => p.id === s.pupilId)!)} (back by ${s.backBy})`).join(', ')}
        </p>
      )}

      <label className="field">
        <span className="field-label">Find a pupil</span>
        <input id="rollcall-search" type="search" placeholder="Name, or a year such as S3" value={query} onChange={(e) => setQuery(e.target.value)} />
      </label>

      <section className="stack-tight">
        <h2 className="section-title">Not yet found ({notFound.length})</h2>
        <ul className="rollcall-grid">
          {notFound.map((r) => (
            <li key={r.pupilId}>
              <button type="button" className="rollcall-tile" onClick={() => update((d) => markFound(d, call.id, r.pupilId, true))}>
                <Avatar name={fullName(r.pupil)} />
                <span className="rollcall-name">
                  <span className="strong">
                    {r.pupil.firstName} {r.pupil.lastName}
                  </span>
                  <span className="small-text muted">
                    {r.pupil.year}
                    {r.note && ` · ${r.note}`}
                  </span>
                </span>
              </button>
            </li>
          ))}
          {notFound.length === 0 && <li className="empty-note">{q ? 'Nobody matches.' : 'Everyone has been found.'}</li>}
        </ul>
      </section>

      {found.length > 0 && (
        <section className="stack-tight">
          <h2 className="section-title">Found ({found.length})</h2>
          <ul className="found-list">
            {found.map((r) => (
              <li key={r.pupilId}>
                <span className="mark-letter" aria-hidden="true">
                  /
                </span>
                <span>
                  {r.pupil.firstName} {r.pupil.lastName} <span className="muted mono">{r.pupil.year}</span>
                </span>
                <button type="button" className="btn ghost small" onClick={() => update((d) => markFound(d, call.id, r.pupilId, false))}>
                  Undo
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="submit-bar">
        <div className="submit-inner">
          <span className="submit-note">{left ? `${left} still to find` : 'Everyone accounted for'}</span>
          {left > 0 ? (
            <ConfirmButton label="Finish roll call" confirmLabel={`Finish with ${left} not found`} onConfirm={finish} danger />
          ) : (
            <button type="button" className="btn primary big" onClick={finish}>
              Finish roll call
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Fire roll call ---------------- */

export function FireView() {
  const { data, update, user } = useApp();
  const now = useNow();
  const date = currentSchoolDate(now);
  const time = hhmm(now);
  const [openId, setOpenId] = useState<string | null>(null);
  const active = data.rollCalls.find((c) => c.kind === 'fire' && !c.finishedAt && (openId ? c.id === openId : true));
  if (active) return <RollCallScreen call={active} onDone={() => setOpenId(null)} />;

  const expected = fireExpected(data, date, time);
  const notRegistered = expected.filter((e) => e.note === 'Not registered yet').length;
  const history = data.rollCalls.filter((c) => c.kind === 'fire').reverse();

  const start = () => {
    const id = `rc-fire-${date}-${Date.now()}`;
    update((d) => startRollCall(d, 'fire', date, time, user.id, id).data);
    setOpenId(id);
  };

  return (
    <div className="stack">
      <PageHeader title="Fire roll call" summary={time >= DAY_ENDS ? 'After the school day, only boarders in the castle are expected.' : 'Everyone registered as in school right now, from the latest registers.'} />
      <section className="card fire-card">
        <span className="tile-figure">{expected.length}</span>
        <span className="muted">pupils should be on site now</span>
        {notRegistered > 0 && <span className="small-text muted">Includes {notRegistered} not registered yet, in case they are in school.</span>}
        <button type="button" className="btn danger big" onClick={start}>
          Start fire roll call
        </button>
        <p className="muted small-text">Signed-out boarders, pupils off site and absent pupils are left out. Staff and visitors are not included in this demo.</p>
      </section>

      {history.length > 0 && (
        <section className="card">
          <h2 className="section-title">Previous roll calls</h2>
          <div className="table-wrap">
            <table className="table compact">
              <thead>
                <tr>
                  <th scope="col">Day</th>
                  <th scope="col">Time</th>
                  <th scope="col">Accounted for</th>
                  <th scope="col" className="hide-sm">Taken by</th>
                </tr>
              </thead>
              <tbody>
                {history.map((c) => (
                  <tr key={c.id}>
                    <td>{formatDate(c.date)}</td>
                    <td className="mono">
                      {c.startedAt}–{c.finishedAt}
                    </td>
                    <td>
                      {c.found.length} of {c.expected.length}
                      {missing(c).length > 0 && <span className="pill bad"> {missing(c).length} not found</span>}
                    </td>
                    <td className="hide-sm">{staffName(data, c.by)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
