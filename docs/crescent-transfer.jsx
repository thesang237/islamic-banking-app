// crescent-transfer.jsx — Send money flow (multi-step)
// Exports: TransferScreen, RequestScreen

function ContactPick({ contacts, value, onPick }) {
  return (
    <div>
      <div style={{ display: 'flex', gap: 14, overflowX: 'auto', padding: '4px 20px 10px', scrollbarWidth: 'none' }}>
        <button onClick={() => onPick('new')} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7, fontFamily: 'inherit' }}>
          <span style={{ width: 56, height: 56, borderRadius: 18, border: '2px dashed var(--line-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--teal-500)' }}>
            <Icon name="plus" size={22} />
          </span>
          <span style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--ink-2)' }}>New</span>
        </button>
        {contacts.map(c => (
          <button key={c.id} onClick={() => onPick(c)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7, fontFamily: 'inherit' }}>
            <span style={{ position: 'relative' }}>
              <Avatar color={c.color} size={56} radius={18} initials={c.initials} />
              {value && value.id === c.id && (
                <span style={{ position: 'absolute', bottom: -2, right: -2, width: 22, height: 22, borderRadius: 99, background: 'var(--teal-500)', border: '2px solid var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name="check" size={12} color="#fff" stroke={3} />
                </span>
              )}
            </span>
            <span style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--ink)', maxWidth: 60, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.name.split(' ')[0]}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Keypad({ onKey }) {
  const keys = ['1','2','3','4','5','6','7','8','9','.','0','del'];
  return (
    <div className="keypad">
      {keys.map(k => (
        <button key={k} onClick={() => onKey(k)}>
          {k === 'del' ? <Icon name="chevL" size={22} style={{ display: 'inline' }} /> : k}
        </button>
      ))}
    </div>
  );
}

function TransferScreen({ nav }) {
  const [step, setStep] = React.useState('who'); // who | new | amount | review | done
  const [to, setTo] = React.useState(null);
  const [amt, setAmt] = React.useState('0');
  const [note, setNote] = React.useState('');
  const [addSadaqah, setAddSadaqah] = React.useState(false);
  // new-payee form
  const [npName, setNpName] = React.useState('');
  const [npAcct, setNpAcct] = React.useState('');
  const [npBank, setNpBank] = React.useState('Crescent One');

  const amountNum = parseFloat(amt) || 0;
  const total = amountNum + (addSadaqah ? 1 : 0);

  const press = (k) => {
    setAmt(prev => {
      if (k === 'del') return prev.length <= 1 ? '0' : prev.slice(0, -1);
      if (k === '.') return prev.includes('.') ? prev : prev + '.';
      if (prev === '0') return k === '.' ? '0.' : k;
      if (prev.includes('.') && prev.split('.')[1].length >= 2) return prev;
      return prev + k;
    });
  };

  if (step === 'done') {
    return <Success amount={total} title="Money sent" doneLabel="Back to home"
      sub={`To ${to.name}${addSadaqah ? ' · incl. RM 1.00 Sadaqah rounding' : ''}`}
      onDone={() => nav.go('home')} />;
  }

  return (
    <div className="screen-anim" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <PushHeader title={step === 'who' ? 'Send money' : (step === 'new' ? 'New recipient' : (to ? to.name : 'Send money'))} onBack={() => step === 'who' ? nav.pop() : (step === 'new' ? setStep('who') : setStep('who'))} />

      {step === 'new' && (
        <div className="screen" style={{ padding: '0 20px' }}>
          <div className="muted" style={{ fontSize: 13, marginBottom: 14, lineHeight: 1.5 }}>Add anyone with a Crescent, bank account or DuitNow ID. Transfers are always free and instant.</div>
          {[['Recipient name', npName, setNpName, 'e.g. Ahmad Zaki', 'text'], ['Account / DuitNow ID', npAcct, setNpAcct, 'Account no. or mobile/email', 'text']].map(([lb, v, set, ph]) => (
            <div key={lb} style={{ marginBottom: 14 }}>
              <div className="muted" style={{ fontSize: 12.5, fontWeight: 600, marginBottom: 7 }}>{lb}</div>
              <input value={v} onChange={e => set(e.target.value)} placeholder={ph} style={{ width: '100%', border: '1px solid var(--line)', background: 'var(--surface)', borderRadius: 14, padding: '14px 16px', fontFamily: 'inherit', fontSize: 15, fontWeight: 600, color: 'var(--ink)', outline: 'none' }} />
            </div>
          ))}
          <div className="muted" style={{ fontSize: 12.5, fontWeight: 600, marginBottom: 8 }}>Bank</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {['Crescent One', 'Maybank', 'CIMB', 'BSN', 'Bank Islam'].map(b => (
              <button key={b} className={'chip' + (npBank === b ? ' chip-active' : '')} onClick={() => setNpBank(b)}>{b}</button>
            ))}
          </div>
          <button className="btn btn-primary btn-block" style={{ marginTop: 22, opacity: npName.trim() && npAcct.trim() ? 1 : 0.4 }} disabled={!npName.trim() || !npAcct.trim()}
            onClick={() => {
              const initials = npName.trim().split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
              setTo({ id: 'np' + Date.now(), name: npName.trim(), sub: npBank + ' · ' + npAcct.trim(), initials, color: '#11725F' });
              setStep('amount');
            }}>Continue</button>
          <div style={{ height: 24 }} />
        </div>
      )}

      {step === 'who' && (
        <div className="screen" style={{ paddingBottom: 20 }}>
          <div style={{ padding: '0 20px 6px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'var(--surface-sunk)', borderRadius: 14, padding: '12px 14px' }}>
              <Icon name="user" size={18} color="var(--ink-3)" />
              <input placeholder="Name, account no. or DuitNow ID" style={{ border: 'none', background: 'none', flex: 1, fontFamily: 'inherit', fontSize: 15, color: 'var(--ink)', outline: 'none' }} />
              <button className="chip" style={{ padding: '6px 10px' }}><Icon name="qr" size={15} /></button>
            </div>
          </div>
          <div className="sec-head" style={{ marginTop: 18 }}><h3>Favourites</h3></div>
          <ContactPick contacts={DATA.contacts} value={to} onPick={(c) => { if (c === 'new') { setStep('new'); } else { setTo(c); setStep('amount'); } }} />
          <div className="sec-head"><h3>All contacts</h3></div>
          <div className="card" style={{ margin: '0 20px' }}>
            {DATA.contacts.map(c => (
              <div key={c.id} className="row" onClick={() => { setTo(c); setStep('amount'); }}>
                <Avatar color={c.color} size={44} initials={c.initials} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>{c.name}</div>
                  <div className="muted" style={{ fontSize: 12.5 }}>{c.sub}</div>
                </div>
                <Icon name="chevR" size={18} color="var(--ink-3)" />
              </div>
            ))}
          </div>
        </div>
      )}

      {step === 'amount' && (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
            <Avatar color={to.color} size={56} radius={18} initials={to.initials} />
            <div style={{ fontWeight: 700, fontSize: 16, marginTop: 10 }}>{to.name}</div>
            <div className="muted" style={{ fontSize: 12.5 }}>{to.sub}</div>
            <div className="serif tnum" style={{ fontSize: 64, fontWeight: 600, marginTop: 22, color: amountNum ? 'var(--ink)' : 'var(--ink-3)' }}>
              <span style={{ fontSize: 30, opacity: 0.55 }}>RM </span>{amt}
            </div>
            <div className="muted" style={{ fontSize: 13, marginTop: 4 }}>Balance RM {fmt(DATA.account.balance)}</div>

            <button onClick={() => setAddSadaqah(s => !s)} style={{
              marginTop: 20, display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer',
              background: addSadaqah ? 'var(--teal-100)' : 'var(--surface-sunk)', border: 'none',
              borderRadius: 14, padding: '11px 15px', fontFamily: 'inherit',
            }}>
              <span style={{ width: 34, height: 34, borderRadius: 10, background: 'var(--gold-500)', color: '#3A2D08', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="give" size={18} /></span>
              <span style={{ textAlign: 'left' }}>
                <span style={{ display: 'block', fontWeight: 700, fontSize: 13.5, color: addSadaqah ? 'var(--teal-700)' : 'var(--ink)' }}>Round up RM 1.00 for Sadaqah</span>
                <span style={{ display: 'block', fontSize: 11.5, color: 'var(--ink-3)' }}>Auto-donate to your chosen cause</span>
              </span>
              <span style={{ width: 22, height: 22, borderRadius: 7, border: '2px solid ' + (addSadaqah ? 'var(--teal-500)' : 'var(--line-2)'), background: addSadaqah ? 'var(--teal-500)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {addSadaqah && <Icon name="check" size={13} color="#fff" stroke={3} />}
              </span>
            </button>
          </div>
          <div style={{ padding: '0 20px calc(20px + env(safe-area-inset-bottom))' }}>
            <Keypad onKey={press} />
            <button className="btn btn-primary btn-block" style={{ marginTop: 12, opacity: amountNum > 0 ? 1 : 0.4 }} disabled={amountNum <= 0} onClick={() => setStep('review')}>Continue</button>
          </div>
        </div>
      )}

      {step === 'review' && (
        <div className="screen" style={{ padding: '0 20px' }}>
          <div className="card" style={{ padding: 22, textAlign: 'center', marginBottom: 16 }}>
            <div className="muted" style={{ fontSize: 13 }}>You’re sending</div>
            <div className="serif tnum" style={{ fontSize: 48, fontWeight: 600, margin: '6px 0' }}><span style={{ fontSize: 24, opacity: 0.55 }}>RM </span>{fmt(total)}</div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 9, background: 'var(--surface-sunk)', borderRadius: 99, padding: '7px 14px 7px 7px', marginTop: 4 }}>
              <Avatar color={to.color} size={28} radius={9} initials={to.initials} />
              <span style={{ fontWeight: 600, fontSize: 14 }}>{to.name}</span>
            </div>
          </div>
          <div className="card" style={{ padding: 4 }}>
            {[['From', DATA.account.label + ' ' + DATA.account.number], ['Transfer fee', 'RM 0.00 — free'], ['Method', 'DuitNow · instant'], ['Arrives', 'Instantly']].map(([k, v], i, arr) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '13px 16px', borderBottom: i < arr.length - 1 ? '1px solid var(--line)' : 'none', fontSize: 14 }}>
                <span className="muted">{k}</span><span style={{ fontWeight: 600 }}>{v}</span>
              </div>
            ))}
            {addSadaqah && (
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '13px 16px', borderTop: '1px solid var(--line)', fontSize: 14 }}>
                <span style={{ color: 'var(--gold-700)', fontWeight: 600 }}>Sadaqah round-up</span><span style={{ fontWeight: 700, color: 'var(--gold-700)' }}>RM 1.00</span>
              </div>
            )}
          </div>
          <input value={note} onChange={e => setNote(e.target.value)} placeholder="Add a note (optional)" style={{ width: '100%', marginTop: 14, border: '1px solid var(--line)', background: 'var(--surface)', borderRadius: 14, padding: '14px 16px', fontFamily: 'inherit', fontSize: 14.5, color: 'var(--ink)', outline: 'none' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center', margin: '18px 0', color: 'var(--ink-3)', fontSize: 12.5 }}>
            <Icon name="lock" size={14} /> Secured with Face ID
          </div>
          <button className="btn btn-primary btn-block" onClick={() => setStep('done')}>
            <Icon name="fingerprint" size={20} /> Confirm & send
          </button>
          <div style={{ height: 24 }} />
        </div>
      )}
    </div>
  );
}

function RequestScreen({ nav }) {
  const [toast, showToast] = useToast();
  const [share, setShare] = React.useState(false);
  return (
    <div className="screen-anim">
      <PushHeader title="Request money" onBack={() => nav.pop()} />
      <div style={{ padding: '0 20px', textAlign: 'center' }}>
        <div className="card" style={{ padding: 26, marginTop: 8 }}>
          <div style={{ width: 200, height: 200, margin: '0 auto', borderRadius: 20, background: '#fff', border: '1px solid var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 14 }}>
            <svg viewBox="0 0 100 100" width="100%" height="100%">
              {Array.from({ length: 100 }).map((_, i) => {
                const x = i % 10, y = Math.floor(i / 10);
                const on = ((x * y + x + y) % 3 === 0) || (x < 3 && y < 3) || (x > 6 && y < 3) || (x < 3 && y > 6);
                return on ? <rect key={i} x={x * 10} y={y * 10} width="9" height="9" rx="1.5" fill="#06302B" /> : null;
              })}
            </svg>
          </div>
          <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
            <Crescent size={24} color="var(--teal-600)" />
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontWeight: 700, fontSize: 15 }}>{DATA.user.name}</div>
              <div className="muted" style={{ fontSize: 12.5 }}>DuitNow · aisha@crescent.my</div>
            </div>
          </div>
          <div className="muted" style={{ fontSize: 13, marginTop: 16 }}>Scan to pay me instantly — no fees</div>
        </div>
        <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
          <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => showToast('DuitNow ID copied')}><Icon name="copy" size={18} /> Copy ID</button>
          <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => setShare(true)}><Icon name="send" size={18} /> Share</button>
        </div>
      </div>
      {share && (
        <Sheet title="Share your code" onClose={() => setShare(false)}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 12, paddingBottom: 8 }}>
            {[['copy', 'Copy link'], ['send', 'Message'], ['doc', 'Save image'], ['more', 'More']].map(([ic, lb]) => (
              <button key={lb} onClick={() => { setShare(false); showToast(lb === 'Copy link' ? 'Link copied' : 'Shared'); }}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 9, padding: '6px 0', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}>
                <span style={{ width: 52, height: 52, borderRadius: 16, background: 'var(--surface-2)', border: '1px solid var(--line)', color: 'var(--teal-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={ic} size={22} /></span>
                <span style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--ink-2)' }}>{lb}</span>
              </button>
            ))}
          </div>
        </Sheet>
      )}
      {toast}
    </div>
  );
}

Object.assign(window, { TransferScreen, RequestScreen, Keypad });
