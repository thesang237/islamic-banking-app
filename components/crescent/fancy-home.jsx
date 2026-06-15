'use client';

import React from 'react';
import { Icon, Pattern } from './icons';
import { fmt, Money, Avatar, TxnRow } from './ui';
import { useCountUp, GoldDust } from './fancy-fx';
import DATA from '@/lib/crescent-data';

function FancyPrayerWidget({ onOpen }) {
  const p = DATA.prayer;
  return (
    <div onClick={onOpen} className="fx-lift" style={{
      margin: '0 20px', display: 'flex', alignItems: 'center', gap: 12,
      padding: '12px 14px', borderRadius: 18, cursor: 'pointer',
      background: 'var(--surface)', boxShadow: 'var(--shadow-card)',
      border: '1px solid var(--line)',
    }}>
      <div style={{
        width: 42, height: 42, borderRadius: 12, flexShrink: 0, overflow: 'hidden', position: 'relative',
        background: 'linear-gradient(150deg,#11725F,#06302B)', color: 'var(--gold-400)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Icon name="mosque" size={22} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--ink-3)' }}>{p.hijri}</div>
        <div style={{ fontSize: 14.5, fontWeight: 700, marginTop: 1 }}>
          Next: {p.next} · <span style={{ color: 'var(--teal-500)' }}>{p.times.find(t => t.name === p.next)?.time}</span>
        </div>
      </div>
      <div style={{ textAlign: 'right' }}>
        <div style={{ fontSize: 11, color: 'var(--ink-3)', fontWeight: 600 }}>in</div>
        <div className="tnum" style={{ fontSize: 14, fontWeight: 700, color: 'var(--gold-600)' }}>{p.countdown}</div>
      </div>
    </div>
  );
}

function FancyQuickAction({ icon, label, onClick, accent }) {
  return (
    <button onClick={onClick} style={{
      flex: 1, background: 'none', border: 'none', cursor: 'pointer',
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
      fontFamily: 'inherit', WebkitTapHighlightColor: 'transparent', overflow: 'visible',
    }}>
      <span className={accent ? 'fx-gold-sheen' : ''} style={{
        width: 52, height: 52, borderRadius: 17,
        background: accent ? 'linear-gradient(160deg,var(--gold-400),var(--gold-600))' : 'rgba(255,255,255,0.16)',
        color: accent ? '#3A2D08' : '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        border: accent ? 'none' : '1px solid rgba(255,255,255,0.18)',
      }}>
        <Icon name={icon} size={23} />
      </span>
      <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--hero-ink-2)' }}>{label}</span>
    </button>
  );
}

function FancyPotCard({ pot, onClick, i, fxOn }) {
  const pct = Math.round((pot.balance / pot.goal) * 100);
  return (
    <div onClick={onClick}
      className={`fx-lift${fxOn ? ' fx-stag' : ''}`}
      style={{
        '--i': 3 + i, minWidth: 158, scrollSnapAlign: 'start', cursor: 'pointer',
        background: 'var(--surface)', borderRadius: 18, padding: 15,
        boxShadow: 'var(--shadow-card)', border: '1px solid var(--line)',
      }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ width: 36, height: 36, borderRadius: 11, background: pot.color + '1A', color: pot.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name={pot.icon} size={19} />
        </div>
        <span className="tnum" style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-3)' }}>{pct}%</span>
      </div>
      <div style={{ fontWeight: 700, fontSize: 14.5, marginTop: 12 }}>{pot.name}</div>
      <Money value={pot.balance} size={15} weight={700} />
      <div className="bar" style={{ marginTop: 10 }}><i style={{ width: pct + '%', background: pot.color }} /></div>
      <div className="muted" style={{ fontSize: 11.5, marginTop: 7 }}>of {DATA.account.currency} {fmt(pot.goal, { dp: 0 })}</div>
    </div>
  );
}

export function FancyHomeScreen({ nav, fxOn = true }) {
  const [hidden, setHidden] = React.useState(false);
  const a = DATA.account;
  const shown = useCountUp(a.balance, { enabled: fxOn, dur: 1300 });

  return (
    <div className="screen-anim">
      {/* Hero region */}
      <div className={`hero${fxOn ? ' fx-stag' : ''}`} style={{ '--i': 0, borderRadius: '0 0 28px 28px', paddingBottom: 22 }}>
        <Pattern color="#fff" opacity={0.06} scale={66} />
        <GoldDust count={22} fxOn={fxOn} />
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '60px 20px 4px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 11, cursor: 'pointer' }} onClick={() => nav.push('profile')}>
            <Avatar color={DATA.user.avatar} size={42} radius={13} initials={DATA.user.initials} />
            <div>
              <div style={{ fontSize: 12.5, color: 'var(--hero-ink-2)' }}>Assalamu&apos;alaikum</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#fff' }}>{DATA.user.first}</div>
            </div>
          </div>
          <button className="icon-btn" onClick={() => nav.push('notifications')} style={{ background: 'rgba(255,255,255,0.16)', color: '#fff', boxShadow: 'none', position: 'relative' }}>
            <Icon name="bell" size={20} />
            <span style={{ position: 'absolute', top: 9, right: 10, width: 7, height: 7, borderRadius: 99, background: 'var(--gold-500)', border: '1.5px solid var(--teal-700)' }} />
          </button>
        </div>

        {/* Balance */}
        <div style={{ position: 'relative', padding: '18px 20px 4px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 13, color: 'var(--hero-ink-2)', fontWeight: 600 }}>{a.label}</span>
            <span className="tag tag-halal" style={{ background: 'rgba(255,255,255,0.16)', color: '#fff', padding: '2px 7px', fontSize: 9.5 }}>No riba</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, marginTop: 8 }}>
            <div className={`serif tnum${fxOn && !hidden ? ' fx-shimmer-text' : ''}`}
              style={{ fontSize: 42, fontWeight: 600, lineHeight: 1.05, letterSpacing: '-0.01em', whiteSpace: 'nowrap', color: '#fff' }}>
              {hidden ? '•• ••••' : <span><span style={{ fontSize: 23, opacity: 0.7 }}>{a.currency} </span>{fmt(shown)}</span>}
            </div>
            <button onClick={() => setHidden(h => !h)} style={{ background: 'none', border: 'none', color: 'var(--hero-ink-2)', cursor: 'pointer', marginBottom: 7 }}>
              <Icon name={hidden ? 'eyeOff' : 'eye'} size={20} />
            </button>
          </div>
          <div style={{ fontSize: 12.5, color: 'var(--hero-ink-2)', marginTop: 7 }}>Crescent One · {a.number}</div>
        </div>

        {/* Quick actions */}
        <div style={{ position: 'relative', display: 'flex', gap: 6, padding: '20px 14px 0' }}>
          <FancyQuickAction icon="send" label="Transfer" onClick={() => nav.push('transfer')} />
          <FancyQuickAction icon="request" label="Request" onClick={() => nav.push('request')} />
          <FancyQuickAction icon="scan" label="Scan" onClick={() => nav.push('scan')} />
          <FancyQuickAction icon="zakat" label="Zakat" accent onClick={() => nav.go('give')} />
        </div>
      </div>

      {/* Prayer widget */}
      <div className={fxOn ? 'fx-stag' : ''} style={{ '--i': 1, marginTop: 16 }}>
        <FancyPrayerWidget onOpen={() => nav.push('prayer')} />
      </div>

      {/* Goals / pots */}
      <div className={`sec-head${fxOn ? ' fx-stag' : ''}`} style={{ '--i': 2 }}>
        <h3>Goals &amp; Pots</h3>
        <a onClick={() => nav.push('newpot')} style={{ cursor: 'pointer' }}>+ New goal</a>
      </div>
      <div style={{ display: 'flex', gap: 12, overflowX: 'auto', padding: '0 20px 4px', scrollSnapType: 'x mandatory', scrollbarWidth: 'none' }}>
        {DATA.pots.map((p, i) => (
          <FancyPotCard key={p.id} pot={p} i={i} fxOn={fxOn} onClick={() => nav.push('pot', { id: p.id })} />
        ))}
      </div>

      {/* Spend insight */}
      <div onClick={() => nav.push('insights')}
        className={`fx-lift${fxOn ? ' fx-stag' : ''}`}
        style={{ '--i': 6, margin: '20px 20px 0', display: 'flex', alignItems: 'center', gap: 13, padding: 15, borderRadius: 18, background: 'var(--surface)', boxShadow: 'var(--shadow-card)', cursor: 'pointer', border: '1px solid var(--line)' }}>
        <div style={{ width: 44, height: 44, borderRadius: 13, background: 'rgba(214,180,90,0.16)', color: 'var(--gold-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="pie" size={22} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: 14.5 }}>June spending</div>
          <div className="muted" style={{ fontSize: 12.5 }}>RM 3,420 · 18% less than May</div>
        </div>
        <Icon name="chevR" size={18} color="var(--ink-3)" />
      </div>

      {/* Recent transactions */}
      <div className={`sec-head${fxOn ? ' fx-stag' : ''}`} style={{ '--i': 7 }}>
        <h3>Recent activity</h3>
        <a onClick={() => nav.push('transactions')} style={{ cursor: 'pointer' }}>See all</a>
      </div>
      <div className={`card${fxOn ? ' fx-stag' : ''}`} style={{ '--i': 8, margin: '0 20px 16px' }}>
        {DATA.transactions.slice(0, 4).map(t => (
          <TxnRow key={t.id} t={t} onClick={() => nav.push('txn', { id: t.id })} />
        ))}
      </div>
      <div style={{ height: 14 }} />
    </div>
  );
}
