'use client';

import React from 'react';
import { Icon, Pattern } from './icons';
import { fmt, Money, PushHeader, Segmented, Spark } from './ui';
import DATA from '@/lib/crescent-data';

export function HalalScreen({ nav }) {
  const inv = DATA.invest;
  return (
    <div className="screen-anim">
      <PushHeader title="Halal screening" onBack={() => nav.pop()} />
      <div style={{ padding: '0 20px' }}>
        <div className="hero" style={{ padding: 22, position: 'relative' }}>
          <Pattern color="#fff" opacity={0.07} scale={60} />
          <div style={{ position: 'relative' }}>
            <span style={{ width: 48, height: 48, borderRadius: 14, background: 'rgba(255,255,255,0.16)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold-400)' }}><Icon name="shield" size={26} /></span>
            <div style={{ fontWeight: 700, fontSize: 19, marginTop: 14 }}>Every holding is Sharia-screened</div>
            <div style={{ color: 'var(--hero-ink-2)', fontSize: 13.5, marginTop: 6, lineHeight: 1.5 }}>Reviewed against AAOIFI standards by our independent Sharia board, refreshed quarterly.</div>
          </div>
        </div>
        <div className="sec-head" style={{ padding: 0, marginTop: 22 }}><h3>What we screen out</h3></div>
        <div className="card" style={{ padding: 4, marginTop: 4 }}>
          {inv.excluded.map((e, i) => (
            <div key={e} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', borderBottom: i < inv.excluded.length - 1 ? '1px solid var(--line)' : 'none' }}>
              <span style={{ width: 30, height: 30, borderRadius: 9, background: 'var(--rose-bg)', color: 'var(--rose)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="close" size={16} stroke={2.5} /></span>
              <span style={{ fontSize: 14.5, fontWeight: 600 }}>{e}</span>
            </div>
          ))}
        </div>
        <div className="card" style={{ marginTop: 16, padding: 18, display: 'flex', gap: 13, alignItems: 'center' }}>
          <span style={{ width: 44, height: 44, borderRadius: 13, background: 'var(--teal-100)', color: 'var(--teal-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="give" size={22} /></span>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 14.5 }}>Purification</div>
            <div className="muted" style={{ fontSize: 12.5 }}>Any incidental non-halal income is auto-donated. RM 4.20 purified this year.</div>
          </div>
        </div>
        <div style={{ height: 20 }} />
      </div>
    </div>
  );
}

export function GrowScreen({ nav }) {
  const [tab, setTab] = React.useState('Savings');
  const s = DATA.savings, inv = DATA.invest;

  return (
    <div className="screen-anim">
      <div style={{ padding: '62px 20px 10px' }}>
        <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 14 }}>Grow</div>
        <Segmented options={['Savings', 'Invest']} value={tab} onChange={setTab} />
      </div>

      {tab === 'Savings' && (
        <div className="screen-anim" style={{ padding: '0 20px' }}>
          <div className="hero" style={{ padding: 22, position: 'relative' }}>
            <Pattern color="#fff" opacity={0.06} scale={62} />
            <div style={{ position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 13.5, color: 'var(--hero-ink-2)', fontWeight: 600 }}>{s.name}</span>
                <span className="tag" style={{ background: 'rgba(255,255,255,0.16)', color: '#fff' }}>Profit-share {s.ratio}</span>
              </div>
              <div className="serif tnum" style={{ fontSize: 44, fontWeight: 600, marginTop: 8 }}><span style={{ fontSize: 24, opacity: 0.6 }}>RM </span>{fmt(s.balance)}</div>
              <div style={{ display: 'flex', gap: 24, marginTop: 14 }}>
                <div>
                  <div style={{ fontSize: 11.5, color: 'var(--hero-ink-2)' }}>Profit earned (YTD)</div>
                  <div className="tnum" style={{ fontWeight: 700, fontSize: 16, color: 'var(--gold-400)' }}>+RM {fmt(s.profitYtd)}</div>
                </div>
                <div>
                  <div style={{ fontSize: 11.5, color: 'var(--hero-ink-2)' }}>Indicative rate</div>
                  <div className="tnum" style={{ fontWeight: 700, fontSize: 16 }}>{s.rate}% p.a.</div>
                </div>
              </div>
            </div>
          </div>

          <div className="card" style={{ marginTop: 16, padding: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <div style={{ fontWeight: 700, fontSize: 15 }}>Balance growth</div>
              <div className="tnum" style={{ fontSize: 13, fontWeight: 700, color: 'var(--pos)' }}>+6.2% 6mo</div>
            </div>
            <div style={{ marginTop: 14 }}><Spark data={s.history} color="var(--teal-500)" h={70} /></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, fontSize: 11, color: 'var(--ink-3)' }}>
              <span>Jan</span><span>Jun</span>
            </div>
          </div>

          <div style={{ background: 'var(--surface-2)', border: '1px solid var(--line)', borderRadius: 16, padding: 16, marginTop: 16, display: 'flex', gap: 12 }}>
            <Icon name="grow" size={20} color="var(--teal-500)" style={{ flexShrink: 0, marginTop: 2 }} />
            <div className="muted" style={{ fontSize: 12.5, lineHeight: 1.55 }}>
              Returns come from <b style={{ color: 'var(--ink)' }}>real profit-sharing (Mudarabah)</b>, not fixed interest. You receive {s.ratio.split(':')[0]}% of profits the bank earns by investing your funds in halal ventures. Returns vary and are not guaranteed.
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12, marginTop: 18 }}>
            <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => nav.push('withdraw')}><Icon name="arrowUp" size={18} /> Withdraw</button>
            <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => nav.push('topup-savings')}><Icon name="plus" size={18} /> Add funds</button>
          </div>
          <div style={{ height: 20 }} />
        </div>
      )}

      {tab === 'Invest' && (
        <div className="screen-anim" style={{ padding: '0 20px' }}>
          <div className="card" style={{ padding: 20 }}>
            <div className="muted" style={{ fontSize: 13, fontWeight: 600 }}>Portfolio value</div>
            <div className="serif tnum" style={{ fontSize: 42, fontWeight: 600, marginTop: 2 }}><span style={{ fontSize: 22, opacity: 0.55 }}>RM </span>{fmt(inv.total)}</div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, marginTop: 6, color: 'var(--pos)', background: 'var(--pos-bg)', borderRadius: 8, padding: '4px 9px', fontSize: 13, fontWeight: 700 }}>
              <Icon name="trend" size={14} /> +RM {fmt(inv.change)} ({inv.changePct}%) today
            </div>
          </div>

          <button onClick={() => nav.push('halal')} style={{ width: '100%', textAlign: 'left', marginTop: 14, display: 'flex', alignItems: 'center', gap: 12, padding: 15, borderRadius: 16, background: 'var(--teal-100)', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}>
            <span style={{ width: 40, height: 40, borderRadius: 12, background: 'var(--teal-600)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="shield" size={20} /></span>
            <span style={{ flex: 1 }}>
              <span style={{ display: 'block', fontWeight: 700, fontSize: 14, color: 'var(--teal-800)' }}>100% Halal-screened portfolio</span>
              <span style={{ display: 'block', fontSize: 12, color: 'var(--teal-700)' }}>See how we screen · AAOIFI standards</span>
            </span>
            <Icon name="chevR" size={18} color="var(--teal-700)" />
          </button>

          <div className="sec-head" style={{ padding: 0, marginTop: 22 }}><h3>Holdings</h3></div>
          <div className="card" style={{ padding: 4, marginTop: 4 }}>
            {inv.holdings.map((h, i) => (
              <div key={h.id} className="row" style={{ borderTop: i ? '1px solid var(--line)' : 'none', padding: '13px 16px' }}>
                <span style={{ width: 42, height: 42, borderRadius: 12, background: h.color + '1A', color: h.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 15 }}>{h.name[0]}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 14.5, display: 'flex', alignItems: 'center', gap: 6 }}>{h.name} <span className="tag tag-halal" style={{ padding: '1px 5px', fontSize: 8.5 }}>Halal</span></div>
                  <div className="muted" style={{ fontSize: 12 }}>{h.tic}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <Money value={h.val} size={14.5} weight={700} color="var(--ink)" />
                  <div className="tnum" style={{ fontSize: 12, fontWeight: 700, color: h.chg >= 0 ? 'var(--pos)' : 'var(--rose)' }}>{h.chg >= 0 ? '+' : ''}{h.chg}%</div>
                </div>
              </div>
            ))}
          </div>
          <button className="btn btn-primary btn-block" style={{ marginTop: 18 }} onClick={() => nav.push('invest-new')}><Icon name="plus" size={18} /> Invest more</button>
          <div style={{ height: 20 }} />
        </div>
      )}
    </div>
  );
}
