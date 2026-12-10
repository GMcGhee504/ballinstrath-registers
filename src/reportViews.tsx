import { useEffect, useMemo, useRef, useState } from 'react';
import { useApp } from './App';
import { SESSION_LABELS, currentSchoolDate, formatDate, isoDate } from './registers';
import {
  Filter,
  absenceByWeekday,
  byYear,
  frequentLates,
  mondayOf,
  percent,
  persistentAbsence,
  pupilStats,
  reasonsBreakdown,
  registerCompletion,
  statsCsv,
  totals,
  weeklyAttendance,
} from './reports';
import { CATEGORY_LABELS, DepartmentId, SchoolData, Weekday, fullName } from './types';
import { PageHeader } from './ui';

type Period = 'week' | 'four-weeks' | 'term' | 'custom';

const PERIOD_LABELS: Record<Period, string> = { week: 'This week', 'four-weeks': 'Last 4 weeks', term: 'This term', custom: 'Choose dates' };
const DAY_SHORT: Record<Weekday, string> = { mon: 'Mon', tue: 'Tue', wed: 'Wed', thu: 'Thu', fri: 'Fri' };

const pct = (n: number) => `${n.toFixed(1)}%`;
const shortDate = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

function staffName(data: SchoolData, id: string) {
  const s = data.staff.find((x) => x.id === id);
  return s ? `${s.title} ${s.lastName}` : id ? 'Unknown' : '';
}

function rangeFor(period: Period, data: SchoolData, custom: { from: string; to: string }): { from: string; to: string } {
  const today = currentSchoolDate(new Date());
  if (period === 'week') return { from: mondayOf(today), to: today };
  if (period === 'four-weeks') {
    const d = new Date(`${mondayOf(today)}T12:00:00`);
    d.setDate(d.getDate() - 21);
    return { from: isoDate(d), to: today };
  }
  if (period === 'term') return { from: data.settings.termStart, to: today };
  return custom;
}

export function ReportsView() {
  const { data, toast } = useApp();
  const [period, setPeriod] = useState<Period>('term');
  const [custom, setCustom] = useState(() => ({ from: data.settings.termStart, to: currentSchoolDate(new Date()) }));
  const [dept, setDept] = useState<DepartmentId | 'all'>('all');

  const range = rangeFor(period, data, custom);
  const filter: Filter = { ...range, departmentId: dept };

  const report = useMemo(() => {
    const stats = pupilStats(data, filter);
    return {
      stats,
      totals: totals(data, stats),
      persistent: persistentAbsence(data, stats),
      lates: frequentLates(stats),
      weeks: weeklyAttendance(data, filter),
      weekdays: absenceByWeekday(data, filter),
      years: byYear(data, stats),
      reasons: reasonsBreakdown(data, filter),
      registers: registerCompletion(data, filter),
    };
  }, [data, filter.from, filter.to, filter.departmentId]); // eslint-disable-line react-hooks/exhaustive-deps

  const t = report.totals;
  const copyCsv = async () => {
    try {
      await navigator.clipboard.writeText(statsCsv(data, report.stats));
      toast('Copied: paste into Google Sheets');
    } catch {
      toast('Copying is not available here');
    }
  };

  return (
    <div className="stack">
      <PageHeader title="Reports" summary={`Attendance from ${formatDate(range.from)} to ${formatDate(range.to)}, counted in half-day sessions.`} />

      <div className="report-controls">
        <div className="segmented" role="group" aria-label="Period">
          {(Object.keys(PERIOD_LABELS) as Period[]).map((p) => (
            <button key={p} type="button" className={p === period ? 'seg active' : 'seg'} aria-pressed={p === period} onClick={() => setPeriod(p)}>
              {PERIOD_LABELS[p]}
            </button>
          ))}
        </div>
        {period === 'custom' && (
          <>
            <label className="field date-field">
              <span className="field-label">From</span>
              <input id="report-from" type="date" value={custom.from} onChange={(e) => e.target.value && setCustom((c) => ({ ...c, from: e.target.value }))} />
            </label>
            <label className="field date-field">
              <span className="field-label">To</span>
              <input id="report-to" type="date" value={custom.to} onChange={(e) => e.target.value && setCustom((c) => ({ ...c, to: e.target.value }))} />
            </label>
          </>
        )}
        <label className="field date-field">
          <span className="field-label">School</span>
          <select id="report-dept" value={dept} onChange={(e) => setDept(e.target.value as DepartmentId | 'all')}>
            <option value="all">Whole school</option>
            {data.departments.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </label>
        <button type="button" className="btn" onClick={copyCsv}>
          Copy pupil figures (CSV)
        </button>
      </div>

      <div className="tiles">
        <div className="tile tone-present">
          <span className="tile-figure">{pct(t.attendancePct)}</span>
          <span className="tile-label">Attendance</span>
        </div>
        <div className="tile tone-authorised">
          <span className="tile-figure">{pct(percent(t.authorised, t.possible))}</span>
          <span className="tile-label">Authorised absence</span>
        </div>
        <div className="tile tone-unexplained">
          <span className="tile-figure">{pct(percent(t.unauthorised, t.possible))}</span>
          <span className="tile-label">Unauthorised absence</span>
        </div>
        <div className="tile tone-late">
          <span className="tile-figure">{t.late}</span>
          <span className="tile-label">Late arrivals</span>
        </div>
        <div className={`tile tone-unexplained ${t.persistent ? 'alert' : ''}`}>
          <span className="tile-figure">{t.persistent}</span>
          <span className="tile-label">Below {data.settings.persistentBelow}% attendance</span>
        </div>
      </div>

      {t.possible === 0 ? (
        <p className="empty-note">No registers have been taken in this period yet.</p>
      ) : (
        <>
          <div className="grid-2">
            <section className="card">
              <h2 className="section-title">Attendance by week</h2>
              <WeeklyChart points={report.weeks} />
            </section>
            <section className="card">
              <h2 className="section-title">Absence by day of the week</h2>
              <WeekdayChart days={report.weekdays} />
            </section>
          </div>

          <div className="grid-2">
            <section className="card">
              <div className="card-head">
                <h2 className="section-title">Below {data.settings.persistentBelow}% attendance</h2>
                <span className="muted">{report.persistent.length}</span>
              </div>
              {report.persistent.length === 0 ? (
                <p className="empty-note">No pupils below {data.settings.persistentBelow}% in this period.</p>
              ) : (
                <div className="table-wrap">
                  <table className="table compact">
                    <thead>
                      <tr>
                        <th scope="col">Pupil</th>
                        <th scope="col" className="num">
                          Attendance
                        </th>
                        <th scope="col" className="num hide-sm">
                          Authorised
                        </th>
                        <th scope="col" className="num hide-sm">
                          Unauthorised
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {report.persistent.map((s) => (
                        <tr key={s.pupil.id}>
                          <td>
                            <span className="strong">{fullName(s.pupil)}</span> <span className="muted mono">{s.pupil.year}</span>
                          </td>
                          <td className="num">
                            <span className="pill bad">{pct(percent(s.attended, s.possible))}</span>
                          </td>
                          <td className="num hide-sm mono">{s.authorised}</td>
                          <td className="num hide-sm mono">{s.unauthorised}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              <p className="muted small-text">Absences counted in half-day sessions. Only pupils with at least a week of registers are included.</p>
            </section>

            <section className="card">
              <h2 className="section-title">Attendance by year</h2>
              <ul className="bar-list">
                {report.years.map((y) => (
                  <li key={y.year}>
                    <span className="mono">{y.year}</span>
                    <span className="bar-track" title={`${y.year}: ${pct(y.attendancePct)}`}>
                      <span className="bar-fill" style={{ width: `${Math.max(0, (y.attendancePct - 80) / 20) * 100}%` }} />
                    </span>
                    <span className="mono num">{pct(y.attendancePct)}</span>
                  </li>
                ))}
              </ul>
              <p className="muted small-text">Bars start at 80% so the differences between years are visible.</p>
            </section>
          </div>

          <div className="grid-2">
            <section className="card">
              <h2 className="section-title">Most late arrivals</h2>
              {report.lates.length === 0 ? (
                <p className="empty-note">Nobody was late in this period.</p>
              ) : (
                <div className="table-wrap">
                  <table className="table compact">
                    <thead>
                      <tr>
                        <th scope="col">Pupil</th>
                        <th scope="col" className="num">
                          Times late
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {report.lates.map((s) => (
                        <tr key={s.pupil.id}>
                          <td>
                            <span className="strong">{fullName(s.pupil)}</span> <span className="muted mono">{s.pupil.year}</span>
                          </td>
                          <td className="num mono">{s.late}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            <section className="card">
              <h2 className="section-title">Absence by reason</h2>
              <ul className="bar-list reasons">
                {report.reasons.map((r) => {
                  const max = report.reasons[0]?.sessions || 1;
                  return (
                    <li key={r.reasonId}>
                      <span className="reason-label">
                        <span className="strong">{r.label}</span>
                        <span className="muted small-text">{r.category === 'pending' ? 'Unauthorised until resolved' : CATEGORY_LABELS[r.category]}</span>
                      </span>
                      <span className="bar-track" title={`${r.label}: ${r.sessions} sessions`}>
                        <span className={`bar-fill ${r.category === 'pending' || r.category === 'unauthorised' ? 'is-bad' : ''}`} style={{ width: `${(r.sessions / max) * 100}%` }} />
                      </span>
                      <span className="mono num">{r.sessions}</span>
                    </li>
                  );
                })}
              </ul>
              <p className="muted small-text">Absent sessions in the period. Fixtures, trips and other school activities count as attendance.</p>
            </section>
          </div>

          <section className="card">
            <div className="card-head">
              <h2 className="section-title">Registers taken on time</h2>
              <span className="figure">{pct(percent(report.registers.onTime, report.registers.total))}</span>
            </div>
            <p className="muted small-text">
              {report.registers.onTime} of {report.registers.total} registers before today were taken by the deadline (allowing 5 minutes). Today's are on the Attendance page.
            </p>
            <div className="grid-2">
              <div>
                <h3 className="sub-title">Taken late ({report.registers.late.length})</h3>
                <ul className="mini-list">
                  {report.registers.late.slice(0, 8).map((r) => (
                    <li key={`${r.date}${r.session}${r.group}`}>
                      <span>
                        {shortDate(r.date)}, {r.group} {SESSION_LABELS[r.session].toLowerCase()}
                      </span>
                      <span className="mono muted">
                        {r.at} (due {r.deadline})
                      </span>
                    </li>
                  ))}
                  {report.registers.late.length === 0 && <li className="muted">None</li>}
                </ul>
              </div>
              <div>
                <h3 className="sub-title">Never taken ({report.registers.missed.length})</h3>
                <ul className="mini-list">
                  {report.registers.missed.slice(0, 8).map((r) => (
                    <li key={`${r.date}${r.session}${r.group}`}>
                      <span>
                        {shortDate(r.date)}, {r.group} {SESSION_LABELS[r.session].toLowerCase()}
                      </span>
                    </li>
                  ))}
                  {report.registers.missed.length === 0 && <li className="muted">None</li>}
                </ul>
              </div>
            </div>
          </section>
        </>
      )}

      <ChangeHistory from={range.from} to={range.to} />
    </div>
  );
}

/* ---------------- Charts ---------------- */

/** Charts are drawn at the width they are shown, so text stays readable on phones. */
function useWidth(): [React.RefObject<HTMLDivElement>, number] {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(640);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setWidth(Math.max(280, Math.round(el.getBoundingClientRect().width)));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width];
}

function WeeklyChart({ points }: { points: { week: string; attendancePct: number }[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const [ref, W] = useWidth();
  if (points.length === 0) return <p className="empty-note">No weeks to show.</p>;
  const H = 220;
  const pad = { l: 44, r: 56, t: 16, b: 30 };
  const lo = Math.min(90, Math.floor(Math.min(...points.map((p) => p.attendancePct)) / 2) * 2 - 2);
  const hi = 100;
  const x = (i: number) => (points.length === 1 ? (pad.l + W - pad.r) / 2 : pad.l + (i / (points.length - 1)) * (W - pad.l - pad.r));
  const y = (v: number) => pad.t + ((hi - v) / (hi - lo)) * (H - pad.t - pad.b);
  const ticks: number[] = [];
  const step = hi - lo > 12 ? 5 : 2;
  for (let v = hi; v >= lo; v -= step) ticks.push(v);
  const line = points.map((p, i) => `${i ? 'L' : 'M'}${x(i)} ${y(p.attendancePct)}`).join(' ');
  const area = `${line} L${x(points.length - 1)} ${y(lo)} L${x(0)} ${y(lo)} Z`;
  const last = points[points.length - 1];
  const labelEvery = Math.ceil(points.length / Math.max(3, Math.floor(W / 80)));

  const onMove = (e: React.PointerEvent<SVGRectElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - box.left) / box.width) * (W - pad.l - pad.r) + pad.l;
    let best = 0;
    points.forEach((_, i) => {
      if (Math.abs(x(i) - px) < Math.abs(x(best) - px)) best = i;
    });
    setHover(best);
  };

  return (
    <div className="chart" ref={ref}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Weekly attendance, latest week ${pct(last.attendancePct)}`}>
        {ticks.map((v) => (
          <g key={v}>
            <line x1={pad.l} x2={W - pad.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={pad.l - 8} y={y(v) + 4} className="axis" textAnchor="end">
              {v}%
            </text>
          </g>
        ))}
        {points.map((p, i) =>
          (i % labelEvery === 0 && points.length - 1 - i >= Math.ceil(labelEvery / 2) + 1) || i === points.length - 1 ? (
            <text key={p.week} x={x(i)} y={H - 8} className="axis" textAnchor="middle">
              {shortDate(p.week)}
            </text>
          ) : null,
        )}
        <path d={area} className="area" />
        <path d={line} className="line" />
        {hover !== null && <line x1={x(hover)} x2={x(hover)} y1={pad.t} y2={H - pad.b} className="crosshair" />}
        {hover !== null && <circle cx={x(hover)} cy={y(points[hover].attendancePct)} r={5} className="dot" />}
        <circle cx={x(points.length - 1)} cy={y(last.attendancePct)} r={4.5} className="dot" />
        <text x={x(points.length - 1) + 10} y={y(last.attendancePct) + 4} className="end-label">
          {pct(last.attendancePct)}
        </text>
        <rect x={pad.l} y={pad.t} width={W - pad.l - pad.r} height={H - pad.t - pad.b} fill="transparent" onPointerMove={onMove} onPointerLeave={() => setHover(null)} />
      </svg>
      {hover !== null && (
        <div className="chart-tip" style={{ left: `${(x(hover) / W) * 100}%` }}>
          <span className="muted">Week of {shortDate(points[hover].week)}</span>
          <strong>{pct(points[hover].attendancePct)}</strong>
        </div>
      )}
    </div>
  );
}

function WeekdayChart({ days }: { days: { day: Weekday; absencePct: number }[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const [ref, W] = useWidth();
  const H = 220;
  const pad = { l: 44, r: 16, t: 24, b: 30 };
  const max = Math.max(4, Math.ceil(Math.max(...days.map((d) => d.absencePct)) / 2) * 2);
  const band = (W - pad.l - pad.r) / days.length;
  const bw = Math.min(24, band * 0.5);
  const y = (v: number) => pad.t + ((max - v) / max) * (H - pad.t - pad.b);
  const base = y(0);
  const ticks: number[] = [];
  for (let v = 0; v <= max; v += max > 8 ? 4 : 2) ticks.push(v);
  const worst = days.reduce((a, b) => (b.absencePct > a.absencePct ? b : a), days[0]);

  return (
    <div className="chart" ref={ref}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Absence is highest on ${DAY_SHORT[worst.day]}day, ${pct(worst.absencePct)} of sessions`}>
        {ticks.map((v) => (
          <g key={v}>
            <line x1={pad.l} x2={W - pad.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={pad.l - 8} y={y(v) + 4} className="axis" textAnchor="end">
              {v}%
            </text>
          </g>
        ))}
        {days.map((d, i) => {
          const cx = pad.l + band * i + band / 2;
          const top = y(d.absencePct);
          const h = Math.max(0, base - top);
          const r = Math.min(4, h);
          // Rounded at the data end, square at the baseline.
          const path = `M${cx - bw / 2} ${base} V${top + r} Q${cx - bw / 2} ${top} ${cx - bw / 2 + r} ${top} H${cx + bw / 2 - r} Q${cx + bw / 2} ${top} ${cx + bw / 2} ${top + r} V${base} Z`;
          return (
            <g key={d.day} onPointerEnter={() => setHover(i)} onPointerLeave={() => setHover(null)}>
              <rect x={cx - band / 2} y={pad.t} width={band} height={H - pad.t - pad.b} fill="transparent" />
              <path d={path} className={hover === i ? 'bar hover' : 'bar'} />
              <text x={cx} y={top - 8} className="cap-label" textAnchor="middle">
                {pct(d.absencePct)}
              </text>
              <text x={cx} y={H - 8} className="axis" textAnchor="middle">
                {DAY_SHORT[d.day]}
              </text>
            </g>
          );
        })}
      </svg>
      {hover !== null && (
        <div className="chart-tip" style={{ left: `${((pad.l + band * hover + band / 2) / W) * 100}%` }}>
          <span className="muted">{DAY_SHORT[days[hover].day]} sessions missed</span>
          <strong>{pct(days[hover].absencePct)}</strong>
        </div>
      )}
    </div>
  );
}

/* ---------------- Change history ---------------- */

function ChangeHistory({ from, to }: { from: string; to: string }) {
  const { data } = useApp();
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(25);
  const q = query.trim().toLowerCase();
  const pupilName = (id: string) => {
    const p = data.pupils.find((x) => x.id === id);
    return p ? fullName(p) : 'Removed pupil';
  };
  const list = useMemo(
    () =>
      data.changes
        .filter((c) => c.date >= from && c.date <= to)
        .filter((c) => !q || pupilName(c.pupilId).toLowerCase().includes(q))
        .slice()
        .reverse(),
    [data.changes, from, to, q], // eslint-disable-line react-hooks/exhaustive-deps
  );

  return (
    <section className="card">
      <div className="card-head">
        <h2 className="section-title">Change history</h2>
        <span className="muted">{list.length} changes</span>
      </div>
      <p className="muted small-text">Every change to a mark: who made it, when, and what it was before. Nobody can edit or delete this list.</p>
      <label className="field">
        <span className="field-label">Pupil</span>
        <input id="history-search" type="search" placeholder="Search by name" value={query} onChange={(e) => setQuery(e.target.value)} />
      </label>
      {list.length === 0 ? (
        <p className="empty-note">No changes in this period. Changes made in the demo appear here.</p>
      ) : (
        <div className="table-wrap">
          <table className="table compact">
            <thead>
              <tr>
                <th scope="col">When</th>
                <th scope="col">Pupil</th>
                <th scope="col">Change</th>
                <th scope="col" className="hide-sm">
                  By
                </th>
              </tr>
            </thead>
            <tbody>
              {list.slice(0, limit).map((c, i) => (
                <tr key={`${c.at}${c.pupilId}${c.session}${i}`}>
                  <td className="mono small-text">
                    {shortDate(c.date)} {c.at.slice(11, 16)}
                  </td>
                  <td>
                    <span className="strong">{pupilName(c.pupilId)}</span> <span className="muted small-text">{SESSION_LABELS[c.session].toLowerCase()}</span>
                  </td>
                  <td className="small-text">
                    <span className="muted">{c.from}</span> → {c.to}
                  </td>
                  <td className="hide-sm small-text">{staffName(data, c.by)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {list.length > limit && (
        <button type="button" className="btn" onClick={() => setLimit((l) => l + 50)}>
          Show more
        </button>
      )}
    </section>
  );
}
