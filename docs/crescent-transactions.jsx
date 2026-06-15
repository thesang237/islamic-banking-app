// crescent-transactions.jsx — full history + detail + insights
// Exports: TransactionsScreen, TxnDetailScreen, InsightsScreen

function TransactionsScreen({ nav }) {
  const [filter, setFilter] = React.useState('All');
  const [q, setQ] = React.useState('');
  const filters = ['All', 'Income', 'Spending', 'Sadaqah'];

  const list = DATA.transactions.filter(t => {
    if (q && !t.name.toLowerCase().includes(q.toLowerCase())) return false;
    if (filter === 'Income') return t.amt > 0;
    if (filter === 'Spending') return t.amt < 0 && !t.sadaqah;
    if (filter === 'Sadaqah') return t.sadaqah;
    return true;
  });

  // group by day label
  const groups = {};
  list.forEach(t => { const d = t.when.split(',')[0]; (groups[d] = groups[d] || []).push(t); });

  return (
    <div className="screen-anim">
      <PushHeader title="Activity" onBack={() => nav.pop()} right={<button className="icon-btn"><Icon name="doc" size={19} /></button>} />
      <div style={{ padding: '0 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'var(--surface-sunk)', borderRadius: 14, padding: '11px 14px' }}>
          <Icon name="scan" size={17} color="var(--ink-3)" />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search transactions" style={{ border: 'none', background: 'none', flex: 1, fontFamily: 'inherit', fontSize: 14.5, color: 'var(--ink)', outline: 'none' }} />
        </div>
      </div>
      <div style={{ display: 'flex', gap: 8, overflowX: 'auto', padding: '14px 20px 6px', scrollbarWidth: 'none' }}>
        {filters.map(f => (
          <button key={f} className={'chip ' + (filter === f ? 'chip-active' : '')} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>

      {Object.keys(groups).map(day => (
        <div key={day}>
          <div style={{ padding: '14px 22px 6px', fontSize: 12.5, fontWeight: 700, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.03em' }}>{day}</div>
          <div className="card" style={{ margin: '0 20px' }}>
            {groups[day].map(t => <TxnRow key={t.id} t={t} onClick={() => nav.push('txn', { id: t.id })} />)}
          </div>
        </div>
      ))}
      {list.length === 0 && <div className="muted" style={{ textAlign: 'center', padding: 40 }}>No transactions found</div>}
      <div style={{ height: 20 }} />
    </div>
  );
}

function TxnDetailScreen({ nav, params }) {
  const t = DATA.transactions.find(x => x.id === params.id) || DATA.transactions[0];
  const positive = t.amt > 0;
  return (
    <div className="screen-anim">
      <PushHeader title="" onBack={() => nav.pop()} right={<button className="icon-btn"><Icon name="more" size={20} /></button>} />
      <div style={{ textAlign: 'center', padding: '6px 20px 0' }}>
        <div className="avatar" style={{ width: 72, height: 72, borderRadius: 22, margin: '0 auto', background: (t.color || '#43544E') + '1A', color: t.color }}>
          <Icon name={t.icon} size={34} />
        </div>
        <div style={{ fontWeight: 700, fontSize: 19, marginTop: 14 }}>{t.name}</div>
        <div className="muted" style={{ fontSize: 13.5 }}>{t.cat} · {t.when}</div>
        <div className="serif tnum" style={{ fontSize: 50, fontWeight: 600, marginTop: 14, color: positive ? 'var(--pos)' : 'var(--ink)' }}>
          {positive ? '+' : '−'}<span style={{ fontSize: 26, opacity: 0.55 }}>RM </span>{fmt(t.amt)}
        </div>
        {t.halal && <span className="tag tag-halal" style={{ marginTop: 12 }}><Icon name="check" size={11} stroke={3} /> Sharia-compliant</span>}
        {t.sadaqah && <span className="tag tag-gold" style={{ marginTop: 12 }}><Icon name="give" size={11} /> Charity</span>}
      </div>

      <div className="card" style={{ margin: '22px 20px 0', padding: 4 }}>
        {[['Status', 'Completed'], ['From', DATA.account.label], ['Reference', 'CRS' + (1000000 + t.id * 7919)], ['Category', t.cat]].map(([k, v], i, arr) => (
          <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 16px', borderBottom: i < arr.length - 1 ? '1px solid var(--line)' : 'none', fontSize: 14.5 }}>
            <span className="muted">{k}</span>
            <span style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
              {k === 'Status' && <span className="dot" style={{ color: 'var(--pos)' }} />}{v}
            </span>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 12, padding: '18px 20px' }}>
        <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => nav.push('receipt', { id: t.id })}><Icon name="doc" size={18} /> Receipt</button>
        <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => nav.push('transfer')}><Icon name="swap" size={18} /> Repeat</button>
      </div>
      {!positive && (
        <div style={{ padding: '0 20px' }}>
          <button className="btn btn-ghost btn-block" style={{ color: 'var(--rose)' }} onClick={() => nav.push('support')}><Icon name="shield" size={18} /> Report a problem</button>
        </div>
      )}
    </div>
  );
}

function InsightsScreen({ nav }) {
  const cats = [
    { name: 'Groceries', amt: 980, color: '#1C8F6B', icon: 'leaf' },
    { name: 'Bills', amt: 642, color: '#43544E', icon: 'bill' },
    { name: 'Transport', amt: 410, color: '#3E8FC4', icon: 'compass' },
    { name: 'Shopping', amt: 388, color: '#C75C5C', icon: 'card' },
    { name: 'Sadaqah & Zakat', amt: 530, color: '#BF9636', icon: 'give' },
    { name: 'Food & dining', amt: 470, color: '#6E5AA6', icon: 'leaf' },
  ];
  const total = cats.reduce((s, c) => s + c.amt, 0);
  let acc = 0;
  const segs = cats.map(c => { const start = acc / total; acc += c.amt; return { ...c, start, end: acc / total }; });
  const R = 54, C = 2 * Math.PI * R;
  return (
    <div className="screen-anim">
      <PushHeader title="Spending insights" onBack={() => nav.pop()} />
      <div style={{ padding: '0 20px' }}>
        <div className="card" style={{ padding: 22, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <svg width="160" height="160" viewBox="0 0 140 140" style={{ transform: 'rotate(-90deg)' }}>
            {segs.map(s => (
              <circle key={s.name} cx="70" cy="70" r={R} fill="none" stroke={s.color} strokeWidth="16"
                strokeDasharray={`${(s.end - s.start) * C} ${C}`} strokeDashoffset={-s.start * C} strokeLinecap="butt" />
            ))}
            <circle cx="70" cy="70" r={R - 9} fill="var(--surface)" />
          </svg>
          <div style={{ marginTop: -118, textAlign: 'center', pointerEvents: 'none' }}>
            <div className="muted" style={{ fontSize: 12 }}>June total</div>
            <div className="serif tnum" style={{ fontSize: 30, fontWeight: 600 }}>RM {fmt(total, { dp: 0 })}</div>
          </div>
          <div style={{ height: 70 }} />
        </div>
        <div className="card" style={{ marginTop: 16, padding: 4 }}>
          {cats.map((c, i) => (
            <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 16px', borderBottom: i < cats.length - 1 ? '1px solid var(--line)' : 'none' }}>
              <span style={{ width: 38, height: 38, borderRadius: 11, background: c.color + '1A', color: c.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={c.icon} size={19} /></span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14.5 }}>{c.name}</div>
                <div className="bar" style={{ marginTop: 6, height: 6 }}><i style={{ width: (c.amt / cats[0].amt * 100) + '%', background: c.color }} /></div>
              </div>
              <Money value={-c.amt} size={14.5} weight={700} color="var(--ink)" />
            </div>
          ))}
        </div>
        <div style={{ height: 20 }} />
      </div>
    </div>
  );
}

Object.assign(window, { TransactionsScreen, TxnDetailScreen, InsightsScreen });
