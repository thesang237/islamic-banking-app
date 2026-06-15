// crescent-give.jsx — Zakat calculator + Sadaqah / charity
// Exports: GiveScreen, ZakatCalcScreen, DonateScreen

function GiveScreen({ nav }) {
  const z = DATA.zakat;
  const pct = Math.round(z.haulProgress * 100);
  return (
    <div className="screen-anim">
      <div style={{ padding: '62px 20px 6px' }}>
        <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em' }}>Give</div>
        <div className="muted" style={{ fontSize: 13.5, marginTop: 2 }}>Zakat, Sadaqah & charity</div>
      </div>

      <div style={{ padding: '8px 20px 0' }}>
        {/* Zakat hero */}
        <div className="hero" style={{ padding: 22, position: 'relative' }}>
          <Pattern color="#fff" opacity={0.07} scale={62} />
          <div style={{ position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <span style={{ width: 38, height: 38, borderRadius: 11, background: 'rgba(255,255,255,0.16)', color: 'var(--gold-400)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="zakat" size={20} /></span>
                <span style={{ fontWeight: 700, fontSize: 16 }}>Zakat due this year</span>
              </div>
              {z.auto && <span className="tag" style={{ background: 'rgba(255,255,255,0.16)', color: '#fff' }}>Auto</span>}
            </div>
            <div className="serif tnum" style={{ fontSize: 46, fontWeight: 600, marginTop: 12 }}><span style={{ fontSize: 24, opacity: 0.6 }}>RM </span>{fmt(z.due)}</div>
            <div style={{ color: 'var(--hero-ink-2)', fontSize: 12.5, marginTop: 4 }}>2.5% of RM {fmt(z.zakatableAssets)} zakatable wealth</div>

            <div style={{ marginTop: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: 'var(--hero-ink-2)', marginBottom: 6 }}>
                <span>Haul progress</span><span className="tnum">{pct}%</span>
              </div>
              <div style={{ height: 7, borderRadius: 99, background: 'rgba(255,255,255,0.2)', overflow: 'hidden' }}>
                <i style={{ display: 'block', height: '100%', width: pct + '%', borderRadius: 99, background: 'linear-gradient(90deg,var(--gold-400),var(--gold-500))' }} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
              <button className="btn btn-gold" style={{ flex: 1 }} onClick={() => nav.push('zakat-pay')}>Pay zakat</button>
              <button className="btn" style={{ flex: '0 0 auto', background: 'rgba(255,255,255,0.16)', color: '#fff' }} onClick={() => nav.push('zakat-calc')}><Icon name="pie" size={18} /> Calculator</button>
            </div>
          </div>
        </div>

        {/* Nisab note */}
        <div style={{ display: 'flex', gap: 12, marginTop: 14, padding: 14, background: 'var(--surface-2)', border: '1px solid var(--line)', borderRadius: 16 }}>
          <Icon name="star" size={18} color="var(--gold-600)" style={{ flexShrink: 0, marginTop: 2 }} />
          <div className="muted" style={{ fontSize: 12.5, lineHeight: 1.5 }}>
            Your wealth is above the <b style={{ color: 'var(--ink)' }}>nisab</b> (RM {fmt(z.nisabValue, { dp: 0 })}, 85g gold). Zakat becomes obligatory once held for one lunar year. RM {fmt(z.paidYtd)} already paid this year.
          </div>
        </div>
      </div>

      {/* Sadaqah causes */}
      <div className="sec-head"><h3>Sadaqah causes</h3><a onClick={() => nav.push('all-causes')}>See all</a></div>
      <div style={{ padding: '0 20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {z.causes.map(c => (
          <button key={c.id} onClick={() => nav.push('donate', { id: c.id })} style={{ textAlign: 'left', background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 18, padding: 15, cursor: 'pointer', fontFamily: 'inherit', boxShadow: 'var(--shadow-card)' }}>
            <span style={{ width: 42, height: 42, borderRadius: 12, background: c.color + '1A', color: c.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={c.icon} size={21} /></span>
            <div style={{ fontWeight: 700, fontSize: 14, marginTop: 11 }}>{c.name}</div>
            <div className="muted" style={{ fontSize: 11.5, marginTop: 2 }}>{c.desc}</div>
            <div style={{ marginTop: 10, fontSize: 12.5, fontWeight: 700, color: 'var(--teal-500)', display: 'flex', alignItems: 'center', gap: 4 }}>Donate <Icon name="chevR" size={13} /></div>
          </button>
        ))}
      </div>

      {/* Giving summary */}
      <div className="sec-head"><h3>Your giving</h3></div>
      <div className="card" style={{ margin: '0 20px', padding: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
          <div><div className="serif tnum" style={{ fontSize: 26, fontWeight: 600, color: 'var(--teal-600)' }}>RM 880</div><div className="muted" style={{ fontSize: 12 }}>Given 2026</div></div>
          <div style={{ width: 1, background: 'var(--line)' }} />
          <div><div className="serif tnum" style={{ fontSize: 26, fontWeight: 600, color: 'var(--gold-600)' }}>14</div><div className="muted" style={{ fontSize: 12 }}>Donations</div></div>
          <div style={{ width: 1, background: 'var(--line)' }} />
          <div><div className="serif tnum" style={{ fontSize: 26, fontWeight: 600, color: 'var(--plum)' }}>6</div><div className="muted" style={{ fontSize: 12 }}>Causes</div></div>
        </div>
      </div>
      <div style={{ height: 16 }} />
    </div>
  );
}

function ZakatCalcScreen({ nav }) {
  const [cash, setCash] = React.useState(28450);
  const [gold, setGold] = React.useState(12000);
  const [invest, setInvest] = React.useState(16240);
  const [savings, setSavings] = React.useState(42680);
  const [debts, setDebts] = React.useState(28000);
  const z = DATA.zakat;

  const net = Math.max(0, cash + gold + invest + savings - debts);
  const due = net >= z.nisabValue ? net * 0.025 : 0;
  const above = net >= z.nisabValue;

  const Field = ({ label, value, set, neg }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', borderBottom: '1px solid var(--line)' }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 600, fontSize: 14.5 }}>{label}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: neg ? 'var(--rose)' : 'var(--ink)' }}>
        <span style={{ fontSize: 13, opacity: 0.6 }}>RM</span>
        <input type="number" value={value} onChange={e => set(Math.max(0, +e.target.value || 0))}
          style={{ width: 92, border: 'none', background: 'none', textAlign: 'right', fontFamily: 'inherit', fontSize: 16, fontWeight: 700, color: 'inherit', outline: 'none' }} />
      </div>
    </div>
  );

  return (
    <div className="screen-anim">
      <PushHeader title="Zakat calculator" onBack={() => nav.pop()} />
      <div style={{ padding: '0 20px' }}>
        <div className="card" style={{ padding: 4 }}>
          <div style={{ padding: '10px 16px 4px', fontSize: 12, fontWeight: 700, color: 'var(--ink-3)', textTransform: 'uppercase' }}>Zakatable assets</div>
          {Field({ label: 'Cash & bank balances', value: cash, set: setCash })}
          {Field({ label: 'Gold & silver', value: gold, set: setGold })}
          {Field({ label: 'Investments & shares', value: invest, set: setInvest })}
          {Field({ label: 'Savings (Mudarabah)', value: savings, set: setSavings })}
          <div style={{ padding: '10px 16px 4px', fontSize: 12, fontWeight: 700, color: 'var(--ink-3)', textTransform: 'uppercase' }}>Deductible</div>
          {Field({ label: 'Debts & liabilities', value: debts, set: setDebts, neg: true })}
        </div>

        <div className="hero" style={{ padding: 22, marginTop: 16, position: 'relative' }}>
          <Pattern color="#fff" opacity={0.06} scale={58} />
          <div style={{ position: 'relative', textAlign: 'center' }}>
            <div style={{ color: 'var(--hero-ink-2)', fontSize: 13 }}>Net zakatable wealth</div>
            <div className="tnum" style={{ fontSize: 18, fontWeight: 700, marginTop: 2 }}>RM {fmt(net)}</div>
            <div style={{ height: 1, background: 'rgba(255,255,255,0.15)', margin: '14px 0' }} />
            <div style={{ color: 'var(--hero-ink-2)', fontSize: 13 }}>Zakat payable (2.5%)</div>
            <div className="serif tnum" style={{ fontSize: 44, fontWeight: 600, marginTop: 2, color: 'var(--gold-400)' }}>RM {fmt(due)}</div>
            <div style={{ marginTop: 10, fontSize: 12, display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.14)', borderRadius: 99, padding: '5px 12px' }}>
              <span className="dot" style={{ color: above ? 'var(--gold-400)' : 'var(--rose)' }} />
              {above ? 'Above nisab — zakat is due' : 'Below nisab — no zakat due'}
            </div>
          </div>
        </div>
        <button className="btn btn-primary btn-block" style={{ marginTop: 18, opacity: due > 0 ? 1 : 0.4 }} disabled={due <= 0} onClick={() => nav.push('zakat-pay')}>Pay RM {fmt(due)} zakat</button>
        <div style={{ height: 20 }} />
      </div>
    </div>
  );
}

function DonateScreen({ nav, params }) {
  const cause = DATA.zakat.causes.find(c => c.id === params.id) || DATA.zakat.causes[0];
  const [amt, setAmt] = React.useState(50);
  const [recur, setRecur] = React.useState(false);
  const [done, setDone] = React.useState(false);
  const presets = [10, 30, 50, 100, 250];

  if (done) return <Success amount={amt} title="Jazakallah khair" doneLabel="Done"
    sub={`Your ${recur ? 'monthly ' : ''}Sadaqah to ${cause.name} is confirmed`} onDone={() => nav.go('give')} />;

  return (
    <div className="screen-anim">
      <PushHeader title="Donate" onBack={() => nav.pop()} />
      <div style={{ padding: '0 20px' }}>
        <div className="card" style={{ padding: 18, display: 'flex', gap: 13, alignItems: 'center' }}>
          <span style={{ width: 50, height: 50, borderRadius: 14, background: cause.color + '1A', color: cause.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={cause.icon} size={24} /></span>
          <div>
            <div style={{ fontWeight: 700, fontSize: 16 }}>{cause.name}</div>
            <div className="muted" style={{ fontSize: 12.5 }}>{cause.desc}</div>
          </div>
        </div>

        <div style={{ textAlign: 'center', padding: '26px 0 6px' }}>
          <div className="muted" style={{ fontSize: 13 }}>Donation amount</div>
          <div className="serif tnum" style={{ fontSize: 56, fontWeight: 600 }}><span style={{ fontSize: 28, opacity: 0.55 }}>RM </span>{amt}</div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
          {presets.map(p => (
            <button key={p} className={'chip ' + (amt === p ? 'chip-active' : '')} style={{ padding: '9px 16px', fontSize: 14 }} onClick={() => setAmt(p)}>RM {p}</button>
          ))}
        </div>

        <button onClick={() => setRecur(r => !r)} style={{ width: '100%', marginTop: 18, display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', borderRadius: 16, background: 'var(--surface)', border: '1px solid var(--line)', cursor: 'pointer', fontFamily: 'inherit', boxShadow: 'var(--shadow-card)' }}>
          <span style={{ width: 38, height: 38, borderRadius: 11, background: 'var(--teal-100)', color: 'var(--teal-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="swap" size={19} /></span>
          <div style={{ flex: 1, textAlign: 'left' }}>
            <div style={{ fontWeight: 700, fontSize: 14 }}>Make it monthly</div>
            <div className="muted" style={{ fontSize: 12 }}>Continuous charity — Sadaqah Jariyah</div>
          </div>
          <span style={{ width: 44, height: 26, borderRadius: 99, background: recur ? 'var(--teal-500)' : 'var(--line-2)', position: 'relative', transition: 'background .2s' }}>
            <span style={{ position: 'absolute', top: 3, left: recur ? 21 : 3, width: 20, height: 20, borderRadius: 99, background: '#fff', transition: 'left .2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
          </span>
        </button>

        <button className="btn btn-primary btn-block" style={{ marginTop: 18 }} onClick={() => setDone(true)}>
          <Icon name="give" size={19} /> Donate RM {amt}{recur ? '/mo' : ''}
        </button>
        <div className="muted" style={{ fontSize: 11.5, textAlign: 'center', marginTop: 12, lineHeight: 1.5 }}>100% of your donation reaches the cause. Crescent One covers all transfer costs.</div>
        <div style={{ height: 20 }} />
      </div>
    </div>
  );
}

Object.assign(window, { GiveScreen, ZakatCalcScreen, DonateScreen });
