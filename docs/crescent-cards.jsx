// crescent-cards.jsx — Cards carousel + management
// Exports: CardsScreen

function BankCard({ card, frozen }) {
  return (
    <div className="bankcard" style={{ background: card.grad }}>
      <Pattern color="#fff" opacity={card.id === 'gold' ? 0.16 : 0.1} scale={54} />
      <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <Crescent size={20} color={card.id === 'gold' ? '#3A2D08' : '#fff'} />
            <span style={{ fontWeight: 700, fontSize: 15, color: card.id === 'gold' ? '#3A2D08' : '#fff' }}>Crescent</span>
          </div>
          <div style={{ fontSize: 11.5, marginTop: 3, opacity: 0.75, color: card.id === 'gold' ? '#3A2D08' : '#fff' }}>{card.name}</div>
        </div>
        {card.contactless && (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" style={{ opacity: 0.85 }}>
            <path d="M8 8a6 6 0 0 1 0 8M11.5 5.5a10 10 0 0 1 0 13M5 11a3 3 0 0 1 0 2" stroke={card.id === 'gold' ? '#3A2D08' : '#fff'} strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        )}
      </div>
      <div style={{ position: 'relative' }}>
        <div style={{ width: 38, height: 28, borderRadius: 6, background: 'linear-gradient(135deg,#E4C879,#BF9636)', marginBottom: 14, opacity: 0.95 }} />
        <div className="tnum" style={{ fontSize: 17, letterSpacing: '0.08em', color: card.id === 'gold' ? '#3A2D08' : '#fff', fontWeight: 600 }}>{card.full}</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12, color: card.id === 'gold' ? '#3A2D08' : '#fff' }}>
          <div>
            <div style={{ fontSize: 9, opacity: 0.6, letterSpacing: '0.08em' }}>CARDHOLDER</div>
            <div style={{ fontSize: 12.5, fontWeight: 600, letterSpacing: '0.04em' }}>{card.holder}</div>
          </div>
          <div>
            <div style={{ fontSize: 9, opacity: 0.6, letterSpacing: '0.08em' }}>EXP</div>
            <div className="tnum" style={{ fontSize: 12.5, fontWeight: 600 }}>{card.exp}</div>
          </div>
          <div style={{ fontWeight: 800, fontStyle: 'italic', fontSize: 18, alignSelf: 'flex-end', letterSpacing: '-0.04em' }}>VISA</div>
        </div>
      </div>
      {frozen && (
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(8,30,26,0.55)', backdropFilter: 'blur(3px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, color: '#fff' }}>
          <Icon name="lock" size={26} />
          <span style={{ fontWeight: 700, fontSize: 14 }}>Card frozen</span>
        </div>
      )}
    </div>
  );
}

function CardControl({ icon, label, on, onClick, danger }) {
  return (
    <button onClick={onClick} style={{
      background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 16,
      padding: '14px 12px', cursor: 'pointer', fontFamily: 'inherit',
      display: 'flex', flexDirection: 'column', gap: 9, alignItems: 'flex-start',
      boxShadow: 'var(--shadow-card)', WebkitTapHighlightColor: 'transparent',
    }}>
      <span style={{ width: 38, height: 38, borderRadius: 11, display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: on ? 'var(--teal-100)' : (danger ? 'var(--rose-bg)' : 'var(--surface-sunk)'),
        color: on ? 'var(--teal-600)' : (danger ? 'var(--rose)' : 'var(--ink-2)') }}>
        <Icon name={icon} size={20} />
      </span>
      <span style={{ fontSize: 13, fontWeight: 600, color: danger ? 'var(--rose)' : 'var(--ink)' }}>{label}</span>
    </button>
  );
}

function CardsScreen({ nav }) {
  const [idx, setIdx] = React.useState(0);
  const [frozen, setFrozen] = React.useState(DATA.cards.map(c => c.frozen));
  const [showNum, setShowNum] = React.useState(false);
  const [contactless, setContactless] = React.useState(true);
  const [online, setOnline] = React.useState(true);
  const [applePay, setApplePay] = React.useState(false);
  const card = DATA.cards[idx];

  const toggleFreeze = () => setFrozen(f => f.map((v, i) => i === idx ? !v : v));

  return (
    <div className="screen-anim">
      <div style={{ padding: '62px 20px 6px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em' }}>Cards</div>
        <button className="icon-btn" onClick={() => nav.push('addcard')}><Icon name="plus" size={20} /></button>
      </div>

      {/* card carousel */}
      <div style={{ display: 'flex', gap: 14, overflowX: 'auto', padding: '8px 20px 6px', scrollSnapType: 'x mandatory', scrollbarWidth: 'none' }}
        onScroll={(e) => { const w = e.target.scrollLeft; setIdx(Math.round(w / (e.target.firstChild.offsetWidth + 14))); }}>
        {DATA.cards.map((c, i) => (
          <div key={c.id} style={{ minWidth: '88%', scrollSnapAlign: 'center' }}>
            <BankCard card={c} frozen={frozen[i]} />
          </div>
        ))}
      </div>

      {/* dots */}
      <div style={{ display: 'flex', gap: 6, justifyContent: 'center', margin: '12px 0 6px' }}>
        {DATA.cards.map((c, i) => (
          <span key={c.id} style={{ width: i === idx ? 18 : 6, height: 6, borderRadius: 99, background: i === idx ? 'var(--teal-500)' : 'var(--line-2)', transition: 'all .2s' }} />
        ))}
      </div>

      {/* spend this month */}
      <div style={{ margin: '8px 20px 0', display: 'flex', gap: 12 }}>
        <div className="card" style={{ flex: 1, padding: 15 }}>
          <div className="muted" style={{ fontSize: 12, fontWeight: 600 }}>Spent this month</div>
          <Money value={card.spendMonth} size={20} weight={700} />
        </div>
        <div className="card" style={{ flex: 1, padding: 15 }}>
          <div className="muted" style={{ fontSize: 12, fontWeight: 600 }}>{card.limit ? 'Financing limit' : 'Account'}</div>
          <div style={{ fontWeight: 700, fontSize: 20 }}>{card.limit ? <Money value={card.limit} size={20} dp={0} /> : 'Wadiah'}</div>
        </div>
      </div>

      {card.limit && (
        <div className="card" style={{ margin: '12px 20px 0', padding: 15 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 8 }}>
            <span style={{ fontWeight: 600 }}>Murabaha financing used</span>
            <span className="tnum muted">{Math.round(card.spendMonth / card.limit * 100)}%</span>
          </div>
          <div className="bar"><i style={{ width: (card.spendMonth / card.limit * 100) + '%', background: 'linear-gradient(90deg,var(--gold-400),var(--gold-600))' }} /></div>
          <div className="muted" style={{ fontSize: 12, marginTop: 9 }}>Fixed profit margin, no compounding interest. Next instalment RM 393.33 on 1 Jul.</div>
        </div>
      )}

      {/* controls */}
      <div className="sec-head"><h3>Card controls</h3></div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, padding: '0 20px' }}>
        <CardControl icon={frozen[idx] ? 'lock' : 'lock'} label={frozen[idx] ? 'Unfreeze card' : 'Freeze card'} on={frozen[idx]} onClick={toggleFreeze} />
        <CardControl icon="eye" label={showNum ? 'Hide details' : 'Show details'} on={showNum} onClick={() => setShowNum(s => !s)} />
        <CardControl icon="scan" label="Contactless" on={contactless} onClick={() => setContactless(v => !v)} />
        <CardControl icon="globe" label="Online payments" on={online} onClick={() => setOnline(v => !v)} />
        <CardControl icon="qr" label="Apple Pay" on={applePay} onClick={() => applePay ? setApplePay(false) : nav.push('applepay')} />
        <CardControl icon="settings" label="Limits" onClick={() => nav.push('limits')} />
      </div>

      {showNum && (
        <div className="card" style={{ margin: '14px 20px 0', padding: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div className="muted" style={{ fontSize: 12 }}>Card number</div>
              <div className="tnum" style={{ fontWeight: 700, fontSize: 16, letterSpacing: '0.05em' }}>4912 8830 1174 {card.number}</div>
            </div>
            <button className="chip"><Icon name="copy" size={14} /> Copy</button>
          </div>
          <div style={{ display: 'flex', gap: 24, marginTop: 14 }}>
            <div><div className="muted" style={{ fontSize: 12 }}>Expiry</div><div className="tnum" style={{ fontWeight: 700 }}>{card.exp}</div></div>
            <div><div className="muted" style={{ fontSize: 12 }}>CVV</div><div className="tnum" style={{ fontWeight: 700 }}>•••</div></div>
          </div>
        </div>
      )}

      <div style={{ padding: '20px 20px 8px' }}>
        <button className="btn btn-ghost btn-block" style={{ color: 'var(--rose)' }} onClick={() => nav.push('report')}>
          <Icon name="shield" size={18} /> Report lost or stolen
        </button>
      </div>
      <div style={{ height: 12 }} />
    </div>
  );
}

Object.assign(window, { CardsScreen, BankCard });
