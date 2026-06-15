// crescent-flows.jsx — real implementations for the former placeholder flows:
// Scan & pay, New goal, New card, Report card, Withdraw, Top-up savings,
// Invest, All causes.
// Exports: ScanScreen, NewPotScreen, AddCardScreen, ReportCardScreen,
//          WithdrawScreen, TopupSavingsScreen, InvestNewScreen, AllCausesScreen

// ---- Shared amount-entry step (keypad + big serif figure) ----
function FlowAmount({ context, balanceLabel, max, cta = 'Continue', onConfirm }) {
  const [amt, setAmt] = React.useState('0');
  const n = parseFloat(amt) || 0;
  const over = max != null && n > max;
  const press = (k) => {
    setAmt(prev => {
      if (k === 'del') return prev.length <= 1 ? '0' : prev.slice(0, -1);
      if (k === '.') return prev.includes('.') ? prev : prev + '.';
      if (prev === '0') return k === '.' ? '0.' : k;
      if (prev.includes('.') && prev.split('.')[1].length >= 2) return prev;
      if (prev.replace('.', '').length >= 8) return prev;
      return prev + k;
    });
  };
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
        {context}
        <div className="serif tnum" style={{ fontSize: 60, fontWeight: 600, marginTop: 18, color: over ? 'var(--rose)' : (n ? 'var(--ink)' : 'var(--ink-3)') }}>
          <span style={{ fontSize: 28, opacity: 0.55 }}>RM </span>{amt}
        </div>
        {balanceLabel && <div className="muted" style={{ fontSize: 13, marginTop: 6 }}>{balanceLabel}</div>}
        {over && <div style={{ fontSize: 12.5, marginTop: 6, color: 'var(--rose)', fontWeight: 600 }}>Exceeds available balance</div>}
      </div>
      <div style={{ padding: '0 20px calc(20px + env(safe-area-inset-bottom))' }}>
        <Keypad onKey={press} />
        <button className="btn btn-primary btn-block" style={{ marginTop: 12, opacity: n > 0 && !over ? 1 : 0.4 }}
          disabled={n <= 0 || over} onClick={() => onConfirm(n)}>{cta}</button>
      </div>
    </div>
  );
}

// ---- Scan & pay ----
function ScanScreen({ nav }) {
  const [found, setFound] = React.useState(false);
  const [step, setStep] = React.useState('scan'); // scan | amount | done
  const [paid, setPaid] = React.useState(0);
  React.useEffect(() => {
    const t = setTimeout(() => setFound(true), 1700);
    return () => clearTimeout(t);
  }, []);
  if (step === 'done') {
    return <Success amount={paid} title="Payment complete" sub="Paid to Warung Salam Corner via DuitNow QR — zero fees." doneLabel="Done" onDone={() => nav.pop()} />;
  }
  if (step === 'amount') {
    return (
      <div className="screen-anim" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <PushHeader title="Warung Salam Corner" onBack={() => setStep('scan')} />
        <FlowAmount
          context={
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Avatar color="#BF9636" size={56} radius={18} initials="WS" />
              <div style={{ fontWeight: 700, fontSize: 16, marginTop: 10 }}>Warung Salam Corner</div>
              <span className="tag tag-halal" style={{ marginTop: 6 }}>Halal certified</span>
            </div>
          }
          balanceLabel={'Balance RM ' + fmt(DATA.account.balance)}
          max={DATA.account.balance}
          cta="Pay now"
          onConfirm={(n) => { setPaid(n); setStep('done'); }} />
      </div>
    );
  }
  return (
    <div className="screen-anim" style={{ position: 'relative', height: '100%', background: 'radial-gradient(640px 480px at 50% 30%, #15201C, #0A100E 70%)', color: '#fff', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <style>{'@keyframes flowScanline { 0% { top: 8%; } 50% { top: 88%; } 100% { top: 8%; } }'}</style>
      <PushHeader title="Scan & pay" onBack={() => nav.pop()} light />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <div style={{ position: 'relative', width: 248, height: 248 }}>
          {/* corner brackets */}
          {[
            { top: 0, left: 0, borderWidth: '3px 0 0 3px', borderRadius: '18px 0 0 0' },
            { top: 0, right: 0, borderWidth: '3px 3px 0 0', borderRadius: '0 18px 0 0' },
            { bottom: 0, left: 0, borderWidth: '0 0 3px 3px', borderRadius: '0 0 0 18px' },
            { bottom: 0, right: 0, borderWidth: '0 3px 3px 0', borderRadius: '0 0 18px 0' },
          ].map((s, i) => (
            <span key={i} style={{ position: 'absolute', width: 44, height: 44, borderStyle: 'solid', borderColor: found ? 'var(--gold-400)' : 'rgba(255,255,255,0.75)', transition: 'border-color .3s', ...s }}></span>
          ))}
          {/* scan line */}
          {!found && <span style={{ position: 'absolute', left: 16, right: 16, height: 2, borderRadius: 2, background: 'linear-gradient(90deg, transparent, var(--teal-300), transparent)', animation: 'flowScanline 2.4s ease-in-out infinite', boxShadow: '0 0 12px rgba(111,214,190,0.8)' }}></span>}
          {/* detected mark */}
          {found && (
            <span className="fx-pop-in" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ width: 64, height: 64, borderRadius: 99, background: 'var(--gold-400)', color: '#3A2D08', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 30px rgba(214,180,90,0.45)' }}>
                <Icon name="check" size={30} stroke={3} />
              </span>
            </span>
          )}
        </div>
        <div style={{ marginTop: 26, fontSize: 14, color: 'rgba(255,255,255,0.65)', fontWeight: 600 }}>
          {found ? 'QR code detected' : 'Point at any DuitNow QR'}
        </div>
        <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
          <button className="chip" style={{ background: 'rgba(255,255,255,0.12)', color: '#fff' }} onClick={() => nav.push('request')}><Icon name="qr" size={15} /> My code</button>
          <button className="chip" style={{ background: 'rgba(255,255,255,0.12)', color: '#fff' }}><Icon name="sun" size={15} /> Torch</button>
        </div>
      </div>
      {found && (
        <div className="fx-pop-in" style={{ margin: '0 20px calc(24px + env(safe-area-inset-bottom))', background: 'var(--surface)', color: 'var(--ink)', borderRadius: 20, padding: 16, display: 'flex', alignItems: 'center', gap: 13, boxShadow: 'var(--shadow-float)' }}>
          <Avatar color="#BF9636" size={46} radius={14} initials="WS" />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 700, fontSize: 15 }}>Warung Salam Corner</div>
            <div className="muted" style={{ fontSize: 12.5 }}>DuitNow QR · Kuala Lumpur</div>
          </div>
          <button className="btn btn-primary" style={{ padding: '11px 20px' }} onClick={() => setStep('amount')}>Pay</button>
        </div>
      )}
    </div>
  );
}

// ---- New goal / pot ----
const POT_TEMPLATES = [
  { id: 'hajj', name: 'Hajj', icon: 'mosque', color: '#0E5A4F' },
  { id: 'umrah', name: 'Umrah', icon: 'star', color: '#11725F' },
  { id: 'qurban', name: 'Qurban', icon: 'gift', color: '#BF9636' },
  { id: 'emergency', name: 'Emergency', icon: 'shield', color: '#3E8FC4' },
  { id: 'education', name: 'Education', icon: 'doc', color: '#6E5AA6' },
  { id: 'custom', name: 'Custom', icon: 'plus', color: '#43544E' },
];

function NewPotScreen({ nav }) {
  const [tpl, setTpl] = React.useState(null);
  const [name, setName] = React.useState('');
  const [goal, setGoal] = React.useState(10000);
  const [monthly, setMonthly] = React.useState(400);
  const [done, setDone] = React.useState(false);
  if (done) {
    return <Success title="Goal created" sub={`${name} · auto-saving RM ${monthly}/month starting 1 Jul.`} doneLabel="View my goals" onDone={() => nav.go('home')} />;
  }
  if (!tpl) {
    return (
      <div className="screen-anim">
        <PushHeader title="New goal" onBack={() => nav.pop()} />
        <div style={{ padding: '0 20px 8px' }} className="muted">What are you saving for?</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, padding: '12px 20px' }}>
          {POT_TEMPLATES.map((p, i) => (
            <button key={p.id} className="fx-stag fx-lift" onClick={() => { setTpl(p); setName(p.id === 'custom' ? '' : p.name + ' Fund'); }}
              style={{ '--i': i, textAlign: 'left', background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 18, padding: 16, cursor: 'pointer', fontFamily: 'inherit', boxShadow: 'var(--shadow-card)' }}>
              <span style={{ width: 42, height: 42, borderRadius: 12, background: p.color + '1A', color: p.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name={p.icon} size={20} />
              </span>
              <div style={{ fontWeight: 700, fontSize: 14.5, marginTop: 11, color: 'var(--ink)' }}>{p.name}</div>
            </button>
          ))}
        </div>
      </div>
    );
  }
  const valid = name.trim().length > 0 && goal > 0;
  return (
    <div className="screen-anim">
      <PushHeader title="New goal" onBack={() => setTpl(null)} />
      <div style={{ padding: '0 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 13, marginBottom: 18 }}>
          <span style={{ width: 52, height: 52, borderRadius: 16, background: tpl.color + '1A', color: tpl.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name={tpl.icon} size={24} />
          </span>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Name your goal" autoFocus={!name}
            style={{ flex: 1, border: '1px solid var(--line)', background: 'var(--surface)', borderRadius: 14, padding: '14px 16px', fontFamily: 'inherit', fontSize: 16, fontWeight: 600, color: 'var(--ink)', outline: 'none' }} />
        </div>

        <div className="muted" style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Target amount</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {[2000, 5000, 10000, 32000].map(g => (
            <button key={g} className={'chip' + (goal === g ? ' chip-active' : '')} onClick={() => setGoal(g)}>RM {fmt(g, { dp: 0 })}</button>
          ))}
        </div>
        <input type="number" value={goal} onChange={e => setGoal(parseInt(e.target.value) || 0)}
          style={{ width: '100%', marginTop: 10, border: '1px solid var(--line)', background: 'var(--surface)', borderRadius: 14, padding: '13px 16px', fontFamily: 'inherit', fontSize: 15, fontWeight: 600, color: 'var(--ink)', outline: 'none' }} />

        <div className="muted" style={{ fontSize: 13, fontWeight: 600, margin: '18px 0 8px' }}>Auto-save monthly</div>
        <div style={{ display: 'flex', gap: 8 }}>
          {[100, 200, 400, 800].map(m => (
            <button key={m} className={'chip' + (monthly === m ? ' chip-active' : '')} onClick={() => setMonthly(m)}>RM {m}</button>
          ))}
        </div>

        <div className="card" style={{ marginTop: 18, padding: 16, display: 'flex', gap: 12, alignItems: 'center' }}>
          <Icon name="calendar" size={20} color="var(--teal-600)" />
          <div style={{ fontSize: 13, lineHeight: 1.5 }} className="muted">
            Saving RM {monthly}/month, you’ll reach <b style={{ color: 'var(--ink)' }}>RM {fmt(goal, { dp: 0 })}</b> in about <b style={{ color: 'var(--ink)' }}>{Math.max(1, Math.ceil(goal / monthly))} months</b>. Funds stay in your no-riba Wadiah account.
          </div>
        </div>

        <button className="btn btn-primary btn-block" style={{ marginTop: 20, opacity: valid ? 1 : 0.4 }} disabled={!valid}
          onClick={() => { DATA.pots.push({ id: 'p' + Date.now(), name: name.trim(), icon: tpl.icon, color: tpl.color, balance: 0, goal }); setDone(true); }}>
          Create goal
        </button>
        <div style={{ height: 24 }} />
      </div>
    </div>
  );
}

// ---- Order a new card ----
const CARD_DESIGNS = [
  { id: 'plat', name: 'Crescent Platinum', grad: 'linear-gradient(145deg,#0E5A4F,#06302B)' },
  { id: 'gold', name: 'Murabaha Gold', grad: 'linear-gradient(145deg,#D6B45A,#9C7A24)' },
  { id: 'onyx', name: 'Crescent Onyx', grad: 'linear-gradient(145deg,#2A2E33,#0C0D0F)' },
];

function AddCardScreen({ nav }) {
  const [type, setType] = React.useState('Virtual');
  const [design, setDesign] = React.useState(CARD_DESIGNS[0]);
  const [done, setDone] = React.useState(false);
  if (done) {
    return <Success title={type === 'Virtual' ? 'Card ready to use' : 'Card ordered'}
      sub={type === 'Virtual' ? `Your virtual ${design.name} is live in your wallet now.` : `Your ${design.name} arrives in 3–5 working days.`}
      doneLabel="Go to cards" onDone={() => nav.go('cards')} />;
  }
  const preview = {
    id: design.id, name: design.name, full: '5388  ••••  ••••  NEW', exp: '06/30',
    holder: DATA.user.name.toUpperCase(), grad: design.grad, contactless: true,
  };
  return (
    <div className="screen-anim">
      <PushHeader title="New card" onBack={() => nav.pop()} />
      <div style={{ padding: '0 20px' }}>
        <Segmented options={['Virtual', 'Physical']} value={type} onChange={setType} />
        <div style={{ marginTop: 18 }}>
          <BankCard card={preview} frozen={false} />
        </div>
        <div style={{ display: 'flex', gap: 10, marginTop: 16, justifyContent: 'center' }}>
          {CARD_DESIGNS.map(d => (
            <button key={d.id} onClick={() => setDesign(d)} aria-label={d.name} style={{
              width: 52, height: 34, borderRadius: 9, background: d.grad, cursor: 'pointer',
              border: design.id === d.id ? '2.5px solid var(--teal-500)' : '2.5px solid transparent',
              outline: design.id === d.id ? '2px solid var(--teal-100)' : 'none',
            }}></button>
          ))}
        </div>
        <div className="card" style={{ marginTop: 18, padding: 4 }}>
          {[['Issuance fee', 'Free'], ['Type', type === 'Virtual' ? 'Instant · in-app & Apple Pay' : 'Physical · contactless Visa'], [type === 'Virtual' ? 'Available' : 'Delivery', type === 'Virtual' ? 'Immediately' : '3–5 working days'], ['Sharia structure', 'Wadiah debit — no riba']].map(([k, v], i, arr) => (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '13px 16px', borderBottom: i < arr.length - 1 ? '1px solid var(--line)' : 'none', fontSize: 14 }}>
              <span className="muted">{k}</span><span style={{ fontWeight: 600 }}>{v}</span>
            </div>
          ))}
        </div>
        <button className="btn btn-primary btn-block" style={{ marginTop: 18 }} onClick={() => setDone(true)}>
          <Icon name="card" size={19} /> {type === 'Virtual' ? 'Create virtual card' : 'Order card'}
        </button>
        <div style={{ height: 24 }} />
      </div>
    </div>
  );
}

// ---- Report lost / stolen ----
function ReportCardScreen({ nav }) {
  const [cardIdx, setCardIdx] = React.useState(0);
  const [reason, setReason] = React.useState('Lost');
  const [done, setDone] = React.useState(false);
  if (done) {
    return <Success title="Card frozen" sub="A free replacement is on its way — 3–5 working days. Your money is safe." doneLabel="Back to cards" onDone={() => nav.go('cards')} />;
  }
  return (
    <div className="screen-anim">
      <PushHeader title="Report card" onBack={() => nav.pop()} />
      <div style={{ padding: '0 20px' }}>
        <div className="muted" style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Which card?</div>
        <div className="card" style={{ padding: 4 }}>
          {DATA.cards.map((c, i) => (
            <div key={c.id} className="row" onClick={() => setCardIdx(i)}>
              <span style={{ width: 46, height: 30, borderRadius: 7, background: c.grad, flexShrink: 0 }}></span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14.5 }}>{c.name}</div>
                <div className="muted" style={{ fontSize: 12 }}>•• {c.number}</div>
              </div>
              <span style={{ width: 22, height: 22, borderRadius: 99, border: '2px solid ' + (cardIdx === i ? 'var(--teal-500)' : 'var(--line-2)'), background: cardIdx === i ? 'var(--teal-500)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {cardIdx === i && <Icon name="check" size={12} color="#fff" stroke={3} />}
              </span>
            </div>
          ))}
        </div>
        <div className="muted" style={{ fontSize: 13, fontWeight: 600, margin: '18px 0 8px' }}>What happened?</div>
        <div style={{ display: 'flex', gap: 8 }}>
          {['Lost', 'Stolen', 'Damaged'].map(r => (
            <button key={r} className={'chip' + (reason === r ? ' chip-active' : '')} onClick={() => setReason(r)}>{r}</button>
          ))}
        </div>
        <div className="card" style={{ marginTop: 18, padding: 16, display: 'flex', gap: 12 }}>
          <Icon name="shield" size={20} color="var(--teal-600)" style={{ flexShrink: 0, marginTop: 2 }} />
          <div className="muted" style={{ fontSize: 13, lineHeight: 1.55 }}>
            The card freezes <b style={{ color: 'var(--ink)' }}>instantly</b>. Online payments, contactless and ATM are blocked. Your account and other cards are unaffected.
          </div>
        </div>
        <button className="btn btn-block" style={{ marginTop: 18, background: 'var(--rose)', color: '#fff' }} onClick={() => setDone(true)}>
          <Icon name="lock" size={18} /> Freeze & replace
        </button>
        <div style={{ height: 24 }} />
      </div>
    </div>
  );
}

// ---- Withdraw from savings ----
function WithdrawScreen({ nav }) {
  const [done, setDone] = React.useState(false);
  const [amt, setAmt] = React.useState(0);
  const s = DATA.savings;
  if (done) {
    return <Success amount={amt} title="Withdrawal complete" sub="Funds arrived in your Wadiah everyday account instantly — no penalties, ever." doneLabel="Done" onDone={() => nav.pop()} />;
  }
  return (
    <div className="screen-anim" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <PushHeader title="Withdraw" onBack={() => nav.pop()} />
      <FlowAmount
        context={
          <div style={{ textAlign: 'center' }}>
            <span className="tag tag-halal">Mudarabah savings</span>
            <div className="muted" style={{ fontSize: 13, marginTop: 8 }}>Available RM {fmt(s.balance)}</div>
          </div>
        }
        max={s.balance}
        cta="Withdraw to Wadiah"
        onConfirm={(n) => { setAmt(n); setDone(true); }} />
    </div>
  );
}

// ---- Top up savings ----
function TopupSavingsScreen({ nav }) {
  const [done, setDone] = React.useState(false);
  const [amt, setAmt] = React.useState(0);
  if (done) {
    return <Success amount={amt} title="Savings topped up" sub={`Profit-sharing at ${DATA.savings.ratio} (you : bank) · ${DATA.savings.rate}% indicative.`} doneLabel="Done" onDone={() => nav.pop()} />;
  }
  return (
    <div className="screen-anim" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <PushHeader title="Add to savings" onBack={() => nav.pop()} />
      <FlowAmount
        context={
          <div style={{ textAlign: 'center' }}>
            <span className="tag tag-gold">Mudarabah · {DATA.savings.ratio} profit share</span>
            <div className="muted" style={{ fontSize: 13, marginTop: 8 }}>From Wadiah · balance RM {fmt(DATA.account.balance)}</div>
          </div>
        }
        max={DATA.account.balance}
        cta="Add to savings"
        onConfirm={(n) => { setAmt(n); setDone(true); }} />
    </div>
  );
}

// ---- Invest in a fund ----
const INVEST_FUNDS = [
  { id: 'wahed', name: 'Wahed FTSE Shariah', tic: 'Global equity', ret: '+8.2% 1Y', icon: 'globe', color: '#0E5A4F' },
  { id: 'sukuk', name: 'Sukuk Income Fund', tic: 'Islamic bonds', ret: '+4.6% 1Y', icon: 'doc', color: '#3E8FC4' },
  { id: 'gold', name: 'Physical Gold', tic: 'Commodity · vaulted', ret: '+11.4% 1Y', icon: 'star', color: '#BF9636' },
  { id: 'kls', name: 'KL Syariah Index', tic: 'MY equity', ret: '+5.1% 1Y', icon: 'trend', color: '#6E5AA6' },
];

function InvestNewScreen({ nav }) {
  const [fund, setFund] = React.useState(null);
  const [done, setDone] = React.useState(false);
  const [amt, setAmt] = React.useState(0);
  if (done) {
    return <Success amount={amt} title="Investment placed" sub={`${fund.name} · screened & approved by our Sharia board.`} doneLabel="View portfolio" onDone={() => nav.go('grow')} />;
  }
  if (fund) {
    return (
      <div className="screen-anim" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <PushHeader title={fund.name} onBack={() => setFund(null)} />
        <FlowAmount
          context={
            <div style={{ textAlign: 'center' }}>
              <span style={{ width: 52, height: 52, borderRadius: 16, background: fund.color + '1A', color: fund.color, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name={fund.icon} size={24} />
              </span>
              <div style={{ marginTop: 10 }}><span className="tag tag-halal">100% halal-screened</span></div>
              <div className="muted" style={{ fontSize: 13, marginTop: 8 }}>Min RM 100 · {fund.ret}</div>
            </div>
          }
          max={DATA.account.balance}
          cta="Invest now"
          onConfirm={(n) => { setAmt(n); setDone(true); }} />
      </div>
    );
  }
  return (
    <div className="screen-anim">
      <PushHeader title="Invest" onBack={() => nav.pop()} />
      <div style={{ padding: '0 20px 8px' }} className="muted">Every fund passes AAOIFI screening — no conventional banking, alcohol, gambling or interest-bearing debt.</div>
      <div className="card" style={{ margin: '12px 20px' }}>
        {INVEST_FUNDS.map(f => (
          <div key={f.id} className="row" onClick={() => setFund(f)}>
            <span style={{ width: 44, height: 44, borderRadius: 13, background: f.color + '1A', color: f.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Icon name={f.icon} size={20} />
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: 15 }}>{f.name}</div>
              <div className="muted" style={{ fontSize: 12.5 }}>{f.tic}</div>
            </div>
            <span className="tnum" style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--pos)' }}>{f.ret}</span>
          </div>
        ))}
      </div>
      <div style={{ height: 12 }} />
    </div>
  );
}

// ---- All causes ----
function AllCausesScreen({ nav }) {
  const extra = [
    { id: 1, name: 'Local Surau & Masjid', desc: 'Maintenance & utilities', icon: 'mosque', color: '#0E5A4F' },
    { id: 2, name: 'Orphan Sponsorship', desc: 'Yayasan Anak Yatim', icon: 'give', color: '#C75C5C' },
    { id: 3, name: 'Clean Water — Gaza', desc: 'Islamic Relief MY', icon: 'globe', color: '#3E8FC4' },
    { id: 4, name: 'Iftar Programme', desc: 'Feed 100 families', icon: 'leaf', color: '#BF9636' },
  ];
  return (
    <div className="screen-anim">
      <PushHeader title="All causes" onBack={() => nav.pop()} />
      <div style={{ padding: '0 20px 8px' }} className="muted">Verified Sharia-compliant charities & waqf funds. 100% of your donation goes to the cause.</div>
      <div className="card" style={{ margin: '12px 20px' }}>
        {extra.map(c => (
          <div key={c.id} className="row" onClick={() => nav.push('donate', { id: c.id })}>
            <span style={{ width: 44, height: 44, borderRadius: 13, background: c.color + '1A', color: c.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Icon name={c.icon} size={20} />
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: 15 }}>{c.name}</div>
              <div className="muted" style={{ fontSize: 12.5 }}>{c.desc}</div>
            </div>
            <Icon name="chevR" size={18} color="var(--ink-3)" />
          </div>
        ))}
      </div>
      <div style={{ height: 12 }} />
    </div>
  );
}

Object.assign(window, {
  ScanScreen, NewPotScreen, AddCardScreen, ReportCardScreen,
  WithdrawScreen, TopupSavingsScreen, InvestNewScreen, AllCausesScreen, FlowAmount,
});
