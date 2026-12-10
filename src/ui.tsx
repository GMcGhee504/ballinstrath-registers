import { ReactNode, useEffect, useRef, useState } from 'react';
import { BoardingType } from './types';

function hashString(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? '') + (parts[parts.length - 1]?.[0] ?? '')).toUpperCase();
}

/** Stand-in for a pupil or staff photo: initials on one of six tinted backgrounds. */
export function Avatar({ name, small, large }: { name: string; small?: boolean; large?: boolean }) {
  const tone = (hashString(name) % 6) + 1;
  const size = small ? 'avatar small' : large ? 'avatar large' : 'avatar';
  return (
    <span className={`${size} tone-${tone}`} aria-hidden="true">
      {initials(name)}
    </span>
  );
}

export function BoardingPill({ type }: { type: BoardingType }) {
  if (type === 'none') return null;
  const label = type === 'full' ? 'Full-time boarder' : type === 'weekly' ? 'Weekly boarder' : 'Flexi boarder';
  return <span className={`pill boarding-${type}`}>{label}</span>;
}

export function PageHeader({ title, summary, actions }: { title: string; summary?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="page-header">
      <div className="page-header-text">
        <h1>{title}</h1>
        {summary && <p className="lede">{summary}</p>}
      </div>
      {actions && <div className="page-actions">{actions}</div>}
    </div>
  );
}

/** Side panel for details and editing; a full-screen sheet on phones. */
export function Panel({ title, onClose, children, footer }: { title: string; onClose: () => void; children: ReactNode; footer?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    ref.current?.focus();
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div className="panel-backdrop" onClick={onClose}>
      <div className="panel" role="dialog" aria-modal="true" aria-label={title} ref={ref} tabIndex={-1} onClick={(e) => e.stopPropagation()}>
        <div className="panel-head">
          <h2>{title}</h2>
          <button type="button" className="btn ghost small" onClick={onClose}>
            Close
          </button>
        </div>
        <div className="panel-body">{children}</div>
        {footer && <div className="panel-foot">{footer}</div>}
      </div>
    </div>
  );
}

/** A two-step button: the first click asks, the second does it. Browser confirm dialogs are not used. */
export function ConfirmButton({ label, confirmLabel, onConfirm, danger }: { label: string; confirmLabel: string; onConfirm: () => void; danger?: boolean }) {
  const [asking, setAsking] = useState(false);
  if (!asking)
    return (
      <button type="button" className={danger ? 'btn danger-outline' : 'btn'} onClick={() => setAsking(true)}>
        {label}
      </button>
    );
  return (
    <span className="confirm">
      <button
        type="button"
        className={danger ? 'btn danger' : 'btn primary'}
        onClick={() => {
          setAsking(false);
          onConfirm();
        }}
      >
        {confirmLabel}
      </button>
      <button type="button" className="btn ghost" onClick={() => setAsking(false)}>
        Cancel
      </button>
    </span>
  );
}
