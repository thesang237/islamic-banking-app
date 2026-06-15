'use client';

import React from 'react';
import { Icon } from './icons';

export function fmt(n, opts = {}) {
  const { sign = false, dp = 2 } = opts;
  const v = Math.abs(n).toLocaleString('en-MY', { minimumFractionDigits: dp, maximumFractionDigits: dp });
  const s = n < 0 ? '−' : (sign ? '+' : '');
  return s + v;
}

export function Money({ value, currency = 'RM', size = 16, weight = 700, color, dim, className = '' }) {
  return (
    <span className={'tnum ' + className} style={{ fontWeight: weight, fontSize: size, color, whiteSpace: 'nowrap' }}>
      <span style={{ fontSize: '0.66em', fontWeight: 600, opacity: dim ? 0.5 : 0.7, marginRight: 2 }}>{currency}</span>
      {fmt(value)}
    </span>
  );
}

export function Avatar({ initials, color, size = 44, radius = 13, children }) {
  return (
    <div className="avatar" style={{
      width: size, height: size, borderRadius: radius,
      background: color, color: '#fff', fontSize: size * 0.34,
    }}>{children || initials}</div>
  );
}

export function TxnRow({ t, onClick }) {
  const positive = t.amt > 0;
  return (
    <div className="row" onClick={onClick}>
      <div className="avatar" style={{ width: 44, height: 44, borderRadius: 13, background: (t.color || '#43544E') + '1A', color: t.color || '#43544E' }}>
        <Icon name={t.icon} size={21} stroke={2} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 600, fontSize: 15, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.name}</span>
          {t.halal && <span className="tag tag-halal" style={{ padding: '2px 6px', fontSize: 9 }}>Halal</span>}
        </div>
        <div className="muted" style={{ fontSize: 12.5, marginTop: 2 }}>{t.cat} · {t.when}</div>
      </div>
      <Money value={t.amt} sign={positive} size={15} weight={700}
        color={positive ? 'var(--pos)' : 'var(--ink)'} />
    </div>
  );
}

export function PushHeader({ title, onBack, right, light }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 8,
      padding: '64px 16px 12px', position: 'sticky', top: 0, zIndex: 10,
      background: light ? 'transparent' : 'var(--bg)',
    }}>
      <button className="icon-btn" onClick={onBack} aria-label="Back" style={light ? { background: 'rgba(255,255,255,0.16)', color: '#fff', boxShadow: 'none' } : null}>
        <Icon name="chevL" size={20} />
      </button>
      <div style={{ flex: 1, fontWeight: 700, fontSize: 18, color: light ? '#fff' : 'var(--ink)' }}>{title}</div>
      {right}
    </div>
  );
}

export function Sheet({ children, onClose, title }) {
  return (
    <div className="sheet-scrim" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-grip" />
        {title && <div style={{ fontWeight: 700, fontSize: 19, margin: '4px 2px 14px' }}>{title}</div>}
        {children}
      </div>
    </div>
  );
}

export function Success({ title, sub, amount, onDone, doneLabel = 'Done' }) {
  return (
    <div className="screen-anim" style={{
      position: 'absolute', inset: 0, zIndex: 90, background: 'var(--hero-grad)',
      color: '#fff', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', padding: 32, textAlign: 'center',
    }}>
      <div style={{
        width: 92, height: 92, borderRadius: 99, background: 'rgba(255,255,255,0.16)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        animation: 'pop .4s cubic-bezier(.2,.9,.3,1.2)', position: 'relative',
      }}>
        <div style={{ width: 64, height: 64, borderRadius: 99, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="check" size={34} color="var(--teal-600)" stroke={3} />
        </div>
      </div>
      {amount != null && <div className="serif tnum" style={{ fontSize: 52, fontWeight: 600, marginTop: 26, position: 'relative', lineHeight: 1.1, whiteSpace: 'nowrap' }}>RM {fmt(amount)}</div>}
      <div style={{ fontSize: 22, fontWeight: 700, marginTop: amount != null ? 6 : 26, position: 'relative' }}>{title}</div>
      {sub && <div style={{ opacity: 0.7, marginTop: 8, fontSize: 15, maxWidth: 260, position: 'relative' }}>{sub}</div>}
      <button className="btn btn-gold" style={{ marginTop: 38, minWidth: 200, position: 'relative' }} onClick={onDone}>{doneLabel}</button>
    </div>
  );
}

export function Stat({ label, children, align = 'left' }) {
  return (
    <div style={{ textAlign: align }}>
      <div className="muted" style={{ fontSize: 12, fontWeight: 600, marginBottom: 3 }}>{label}</div>
      <div style={{ fontWeight: 700, fontSize: 17 }}>{children}</div>
    </div>
  );
}

export function Segmented({ options, value, onChange }) {
  return (
    <div className="seg">
      {options.map((o) => (
        <button key={o} className={value === o ? 'on' : ''} onClick={() => onChange(o)}>{o}</button>
      ))}
    </div>
  );
}

export function Spark({ data, color = 'var(--teal-500)', h = 56, w = 320, fill = true }) {
  const min = Math.min(...data), max = Math.max(...data);
  const rng = max - min || 1;
  const pts = data.map((d, i) => [(i / (data.length - 1)) * w, h - 6 - ((d - min) / rng) * (h - 12)]);
  const line = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  const area = line + ` L${w} ${h} L0 ${h} Z`;
  const gid = React.useMemo(() => 'sg' + Math.random().toString(36).slice(2, 7), []);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height={h} preserveAspectRatio="none">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.28" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {fill && <path d={area} fill={`url(#${gid})`} />}
      <path d={line} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r="3.5" fill={color} />
    </svg>
  );
}

export function useToast() {
  const [msg, setMsg] = React.useState(null);
  const timerRef = React.useRef(null);
  const show = React.useCallback((m) => {
    setMsg(m);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setMsg(null), 1900);
  }, []);
  const view = msg ? (
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 42, display: 'flex', justifyContent: 'center', zIndex: 300, pointerEvents: 'none' }}>
      <div style={{ background: 'var(--ink)', color: 'var(--bg)', padding: '12px 20px', borderRadius: 14, fontSize: 14, fontWeight: 600, boxShadow: 'var(--shadow-float)', display: 'flex', alignItems: 'center', gap: 8 }}>
        <Icon name="check" size={16} stroke={3} /> {msg}
      </div>
    </div>
  ) : null;
  return [view, show];
}
