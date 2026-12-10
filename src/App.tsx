import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { browserStore } from './store';
import { ROLE_LABELS, Role, SchoolData, Staff } from './types';
import { DataView, GroupsView, OverviewView, PupilsView, SetupView, StaffView } from './views';
import { OfficeView, RegistersView } from './registerViews';
import { DaySheetView } from './dayViews';
import { CastleView, FireView } from './safetyViews';
import { ReportsView } from './reportViews';
import { currentSchoolDate, followUps, simulateDemoDay } from './registers';
import { Avatar } from './ui';

type Action = 'editPupils' | 'setup' | 'importData' | 'office' | 'daySheet' | 'boarding';

interface AppContextValue {
  data: SchoolData;
  update: (change: (draft: SchoolData) => SchoolData) => void;
  replace: (data: SchoolData) => void;
  user: Staff;
  can: (action: Action) => boolean;
  toast: (message: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside the app');
  return ctx;
}

const USER_KEY = 'school-register-poc:user';

const VIEWS = [
  { id: 'overview', label: 'Overview', needs: null },
  { id: 'registers', label: 'Registers', needs: null },
  { id: 'office', label: 'Attendance', needs: 'office' },
  { id: 'day-sheet', label: 'Day sheet', needs: 'daySheet' },
  { id: 'castle', label: 'Castle', needs: 'boarding' },
  { id: 'fire', label: 'Fire roll call', needs: null },
  { id: 'reports', label: 'Reports', needs: 'office' },
  { id: 'pupils', label: 'Pupils', needs: null },
  { id: 'groups', label: 'Groups', needs: null },
  { id: 'staff', label: 'Staff', needs: null },
  { id: 'school-setup', label: 'Setup', needs: 'setup' },
  { id: 'data', label: 'Import and export', needs: 'importData' },
] as const;
type ViewId = (typeof VIEWS)[number]['id'];

/**
 * The menu, grouped by what people are doing: today's work, boarding and safety,
 * reports, and the school's records. A section with nothing the person can use is hidden.
 */
const MENU: { heading: string | null; items: ViewId[] }[] = [
  { heading: null, items: ['overview'] },
  { heading: 'Today', items: ['registers', 'office', 'day-sheet'] },
  { heading: 'Boarding and safety', items: ['castle', 'fire'] },
  { heading: null, items: ['reports'] },
  { heading: 'School', items: ['pupils', 'groups', 'staff', 'school-setup', 'data'] },
];

function readHash(): ViewId {
  const h = location.hash.replace('#', '');
  return (VIEWS.find((v) => v.id === h)?.id ?? 'overview') as ViewId;
}

function hasRole(user: Staff, ...roles: Role[]) {
  return user.roles.some((r) => roles.includes(r));
}

export default function App() {
  const [data, setData] = useState<SchoolData>(() => browserStore.load());
  const [userId, setUserId] = useState<string | null>(() => {
    try {
      return localStorage.getItem(USER_KEY);
    } catch {
      return null;
    }
  });
  const [view, setView] = useState<ViewId>(readHash);
  const [message, setMessage] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onHash = () => {
      setView(readHash());
      setMenuOpen(false);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => setMessage(null), 3200);
    return () => clearTimeout(t);
  }, [message]);

  const update = useCallback((change: (draft: SchoolData) => SchoolData) => {
    setData((prev) => {
      const next = change(prev);
      browserStore.save(next);
      return next;
    });
  }, []);

  const replace = useCallback((next: SchoolData) => {
    browserStore.save(next);
    setData(next);
  }, []);

  // Demo only: fill today with a realistic day, adding each part once its time has passed.
  const simulated = data.simulatedDates.length;
  useEffect(() => {
    const run = () => update((d) => simulateDemoDay(d, currentSchoolDate(new Date()), new Date()));
    run();
    const t = setInterval(run, 60000);
    return () => clearInterval(t);
  }, [update, simulated === 0]); // eslint-disable-line react-hooks/exhaustive-deps

  const signIn = (id: string | null) => {
    setUserId(id);
    try {
      if (id) localStorage.setItem(USER_KEY, id);
      else localStorage.removeItem(USER_KEY);
    } catch {
      // Ignore storage errors.
    }
  };

  const user = data.staff.find((s) => s.id === userId) ?? null;

  const ctx = useMemo<AppContextValue | null>(() => {
    if (!user) return null;
    return {
      data,
      update,
      replace,
      user,
      can: (action) => {
        if (action === 'setup') return hasRole(user, 'admin');
        if (action === 'office') return hasRole(user, 'admin', 'office', 'leader');
        if (action === 'daySheet' || action === 'boarding') return hasRole(user, 'admin', 'office', 'leader', 'boarding');
        return hasRole(user, 'admin', 'office');
      },
      toast: setMessage,
    };
  }, [data, update, replace, user]);

  if (!ctx || !user) return <SignIn staff={data.staff} schoolName={data.school.name} onSignIn={signIn} />;

  // Teachers only need to take registers (and a fire roll call), so they see nothing else.
  const teacherOnly = user.roles.every((r) => r === 'teacher');
  const allowed = teacherOnly ? VIEWS.filter((v) => v.id === 'registers' || v.id === 'fire') : VIEWS.filter((v) => !v.needs || ctx.can(v.needs));
  const current = allowed.some((v) => v.id === view) ? view : allowed[0].id;
  const toFollowUp = ctx.can('office') ? followUps(data, currentSchoolDate(new Date())).length : 0;

  const nav = (
    <SideNav
      allowed={allowed.map((v) => v.id)}
      current={current}
      badges={{ office: toFollowUp }}
      user={user}
      onSwitchUser={() => signIn(null)}
    />
  );

  return (
    <AppContext.Provider value={ctx}>
      <div className="layout">
        <aside className="sidebar" aria-label="Main menu">
          <Brand name={data.school.name} />
          {nav}
        </aside>

        <div className="content">
          <header className="mobilebar">
            <Brand name={data.school.name} />
            <button type="button" className="btn menu-button" aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(true)}>
              <span className="menu-icon" aria-hidden="true" />
              Menu
            </button>
          </header>
          {data.school.demo && (
            <div className="demo-band">
              <div className="demo-inner">Proof of concept. The school, pupils and staff are invented, and changes are saved in this browser only.</div>
            </div>
          )}
          <main className="main">
            {current === 'overview' && <OverviewView />}
            {current === 'registers' && <RegistersView />}
            {current === 'office' && <OfficeView />}
            {current === 'day-sheet' && <DaySheetView />}
            {current === 'castle' && <CastleView />}
            {current === 'fire' && <FireView />}
            {current === 'reports' && <ReportsView />}
            {current === 'pupils' && <PupilsView />}
            {current === 'groups' && <GroupsView />}
            {current === 'staff' && <StaffView />}
            {current === 'school-setup' && <SetupView />}
            {current === 'data' && <DataView />}
          </main>
        </div>

        {menuOpen && (
          <div className="drawer-backdrop" onClick={() => setMenuOpen(false)}>
            <div id="mobile-menu" className="drawer" role="dialog" aria-modal="true" aria-label="Main menu" onClick={(e) => e.stopPropagation()}>
              <div className="drawer-head">
                <Brand name={data.school.name} />
                <button type="button" className="btn ghost small" onClick={() => setMenuOpen(false)}>
                  Close
                </button>
              </div>
              {nav}
            </div>
          </div>
        )}

        {message && (
          <div className="toast" role="status">
            {message}
          </div>
        )}
      </div>
    </AppContext.Provider>
  );
}

function Brand({ name }: { name: string }) {
  return (
    <a className="brand" href="#overview">
      <span className="crest" aria-hidden="true">
        {name[0]}
      </span>
      <span className="brand-text">
        <span className="brand-name">{name}</span>
        <span className="brand-sub">Registers</span>
      </span>
    </a>
  );
}

function SideNav({
  allowed,
  current,
  badges,
  user,
  onSwitchUser,
}: {
  allowed: ViewId[];
  current: ViewId;
  badges: Partial<Record<ViewId, number>>;
  user: Staff;
  onSwitchUser: () => void;
}) {
  const label = (id: ViewId) => VIEWS.find((v) => v.id === id)!.label;
  const sections = MENU.map((s) => ({ ...s, items: s.items.filter((id) => allowed.includes(id)) })).filter((s) => s.items.length);
  return (
    <>
      <nav className="side-nav">
        {sections.map((s, i) => (
          <div className="nav-section" key={s.heading ?? `standalone-${i}`}>
            {s.heading && <div className="nav-heading">{s.heading}</div>}
            <ul>
              {s.items.map((id) => (
                <li key={id}>
                  <a href={`#${id}`} className={id === current ? 'nav-item active' : 'nav-item'} aria-current={id === current ? 'page' : undefined}>
                    <span>{label(id)}</span>
                    {!!badges[id] && (
                      <span className="nav-badge" aria-label={`${badges[id]} to follow up`}>
                        {badges[id]}
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <div className="who">
        <Avatar name={`${user.firstName} ${user.lastName}`} small />
        <div className="who-text">
          <div className="who-name">
            {user.title} {user.lastName}
          </div>
          <div className="who-role">{user.roles.map((r) => ROLE_LABELS[r]).join(', ')}</div>
        </div>
        <button type="button" className="btn ghost small" onClick={onSwitchUser}>
          Switch user
        </button>
      </div>
    </>
  );
}

function SignIn({ staff, schoolName, onSignIn }: { staff: Staff[]; schoolName: string; onSignIn: (id: string) => void }) {
  // In the real system staff sign in with their school Google account.
  // The demo lets you pick a person to see what each role can do.
  const featured = ['karen-mathieson', 'lorna-petrie', 'hannah-brodie', 'craig-milne', 'neil-carnegie', 'fiona-lennox'];
  const people = featured.map((id) => staff.find((s) => s.id === id)).filter((s): s is Staff => !!s);
  return (
    <div className="signin">
      <div className="signin-card">
        <span className="crest large" aria-hidden="true">
          {schoolName[0]}
        </span>
        <h1>{schoolName}</h1>
        <p className="lede">Registers and the school day, in one place.</p>
        <p className="muted small-text">
          In the finished system staff sign in with their school Google account. For this demo, choose who you are to see what each role can do.
        </p>
        <ul className="signin-list">
          {people.map((s) => (
            <li key={s.id}>
              <button type="button" className="signin-person" onClick={() => onSignIn(s.id)}>
                <Avatar name={`${s.firstName} ${s.lastName}`} />
                <span className="signin-text">
                  <span className="signin-name">
                    {s.title} {s.firstName} {s.lastName}
                  </span>
                  <span className="signin-job">
                    {s.jobTitle} · {s.roles.map((r) => ROLE_LABELS[r]).join(', ')}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <p className="muted small-text">Invented school and people, for demonstration only.</p>
      </div>
    </div>
  );
}
