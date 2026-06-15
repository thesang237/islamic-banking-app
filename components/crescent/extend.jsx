'use client';

import React from 'react';
import { Icon, Pattern, Crescent } from './icons';
import { fmt, Avatar, PushHeader, Sheet, Success, useToast } from './ui';
import { BankCard } from './cards';
import { Keypad } from './transfer';
import DATA from '@/lib/crescent-data';

// ── Shared helpers ──────────────────────────────────────────────────────────
export function Switch({ on, onChange }) {
  return (
    <button onClick={(e) => { e.stopPropagation(); onChange(!on); }} aria-pressed={on} style={{
      width: 46, height: 28, borderRadius: 99, flexShrink: 0, cursor: 'pointer', border: 'none',
      background: on ? 'var(--teal-500)' : 'var(--line-2)', position: 'relative', transition: 'background .2s',
    }}>
      <span style={{ position: 'absolute', top: 3, left: on ? 21 : 3, width: 22, height: 22, borderRadius: 99, background: '#fff', transition: 'left .2s', boxShadow: '0 1px 3px rgba(0,0,0,0.25)' }} />
    </button>
  );
}

export function ToggleRow({ icon, label, sub, value, onChange, color = 'var(--teal-600)', bg = 'var(--teal-100)', last }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 16px', borderBottom: last ? 'none' : '1px solid var(--line)' }}>
      {icon && <span style={{ width: 36, height: 36, borderRadius: 10, background: bg, color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Icon name={icon} size={19} /></span>}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 600, fontSize: 14.5 }}>{label}</div>
        {sub && <div className="muted" style={{ fontSize: 12, marginTop: 1 }}>{sub}</div>}
      </div>
      <Switch on={value} onChange={onChange} />
    </div>
  );
}

export function NavRow({ icon, label, detail, onClick, color = 'var(--teal-600)', bg = 'var(--teal-100)', last, danger }) {
  return (
    <div className="row" onClick={onClick} style={{ borderTop: 'none', borderBottom: last ? 'none' : '1px solid var(--line)' }}>
      <span style={{ width: 36, height: 36, borderRadius: 10, background: danger ? 'var(--rose-bg)' : bg, color: danger ? 'var(--rose)' : color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={icon} size={19} /></span>
      <span style={{ flex: 1, fontWeight: 600, fontSize: 15, color: danger ? 'var(--rose)' : 'var(--ink)' }}>{label}</span>
      {detail && <span className="muted" style={{ fontSize: 13.5 }}>{detail}</span>}
      <Icon name="chevR" size={17} color="var(--ink-3)" />
    </div>
  );
}

export function RadioRow({ label, sub, sel, onClick, last }) {
  return (
    <div className="row" onClick={onClick} style={{ borderTop: 'none', borderBottom: last ? 'none' : '1px solid var(--line)' }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 600, fontSize: 14.5 }}>{label}</div>
        {sub && <div className="muted" style={{ fontSize: 12, marginTop: 1 }}>{sub}</div>}
      </div>
      <span style={{ width: 22, height: 22, borderRadius: 99, border: '2px solid ' + (sel ? 'var(--teal-500)' : 'var(--line-2)'), background: sel ? 'var(--teal-500)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        {sel && <Icon name="check" size={12} color="#fff" stroke={3} />}
      </span>
    </div>
  );
}

function SecHead({ children }) {
  return <div style={{ padding: '8px 22px 6px', fontSize: 12, fontWeight: 700, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{children}</div>;
}

// ── Shared amount-entry keypad ───────────────────────────────────────────────
export function FlowAmount({ context, balanceLabel, max, cta = 'Continue', onConfirm }) {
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

// ── Personal details ─────────────────────────────────────────────────────────
export function PersonalDetailsScreen({ nav }) {
  const [name, setName] = React.useState(DATA.user.name);
  const [email, setEmail] = React.useState('aisha@crescent.my');
  const [phone, setPhone] = React.useState('+60 12-345 6789');
  const [addr, setAddr] = React.useState('12, Jalan Damai, 50480 Kuala Lumpur');
  const [done, setDone] = React.useState(false);
  if (done) return <Success title="Details updated" sub="Your personal information has been saved securely." doneLabel="Back to profile" onDone={() => nav.pop()} />;
  const Field = ({ label, value, set, verified, type }) => (
    <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--line)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="muted" style={{ fontSize: 12, fontWeight: 600 }}>{label}</span>
        {verified && <span className="tag tag-halal" style={{ padding: '1px 7px', fontSize: 9 }}><Icon name="check" size={9} stroke={3} /> Verified</span>}
      </div>
      <input value={value} onChange={e => set(e.target.value)} type={type || 'text'}
        style={{ width: '100%', border: 'none', background: 'none', fontFamily: 'inherit', fontSize: 15.5, fontWeight: 600, color: 'var(--ink)', outline: 'none', marginTop: 4, padding: 0 }} />
    </div>
  );
  return (
    <div className="screen-anim">
      <PushHeader title="Personal details" onBack={() => nav.pop()} />
      <div style={{ textAlign: 'center', padding: '0 20px 14px' }}>
        <Avatar color={DATA.user.avatar} size={72} radius={22} initials={DATA.user.initials} />
        <button className="chip" style={{ marginTop: 12 }}><Icon name="user" size={14} /> Change photo</button>
      </div>
      <div className="card" style={{ margin: '0 20px', padding: 4 }}>
        <Field label="Full name" value={name} set={setName} />
        <Field label="Email" value={email} set={setEmail} verified type="email" />
        <Field label="Mobile number" value={phone} set={setPhone} verified />
        <Field label="Home address" value={addr} set={setAddr} />
        <div style={{ padding: '12px 16px' }}>
          <div className="muted" style={{ fontSize: 12, fontWeight: 600 }}>NRIC</div>
          <div style={{ fontSize: 15.5, fontWeight: 600, marginTop: 4 }}>880214-14-•••• <span className="tag tag-halal" style={{ padding: '1px 7px', fontSize: 9, marginLeft: 6 }}>Locked</span></div>
        </div>
      </div>
      <div style={{ padding: '18px 20px 8px' }}>
        <button className="btn btn-primary btn-block" onClick={() => setDone(true)}>Save changes</button>
      </div>
      <div className="muted" style={{ textAlign: 'center', fontSize: 11.5, padding: '4px 30px 24px', lineHeight: 1.5 }}>To change locked fields, verify your identity at a branch or via secure video KYC.</div>
    </div>
  );
}

// ── Security ──────────────────────────────────────────────────────────────────
export function SecurityScreen({ nav }) {
  const [faceId, setFaceId] = React.useState(true);
  const [bioPay, setBioPay] = React.useState(true);
  const [hideBal, setHideBal] = React.useState(false);
  const [alerts, setAlerts] = React.useState(true);
  const devices = [
    { n: 'iPhone 15 Pro', s: 'Kuala Lumpur · This device', cur: true },
    { n: 'iPad Air', s: 'Kuala Lumpur · 3 days ago' },
    { n: 'Chrome · macOS', s: 'Petaling Jaya · 12 Jun' },
  ];
  return (
    <div className="screen-anim">
      <PushHeader title="Security & Face ID" onBack={() => nav.pop()} />
      <SecHead>Sign in</SecHead>
      <div className="card" style={{ margin: '0 20px 16px', padding: 4 }}>
        <ToggleRow icon="fingerprint" label="Face ID login" sub="Unlock the app instantly" value={faceId} onChange={setFaceId} />
        <ToggleRow icon="lock" label="Biometric payments" sub="Confirm transfers with Face ID" value={bioPay} onChange={setBioPay} />
        <ToggleRow icon="eyeOff" label="Hide balances on open" value={hideBal} onChange={setHideBal} last />
      </div>
      <SecHead>Account</SecHead>
      <div className="card" style={{ margin: '0 20px 16px', padding: 4 }}>
        <NavRow icon="lock" label="Change passcode" detail="6-digit" onClick={() => nav.push('changepin')} />
        <ToggleRow icon="bell" label="Login & payment alerts" value={alerts} onChange={setAlerts} last />
      </div>
      <SecHead>Trusted devices</SecHead>
      <div className="card" style={{ margin: '0 20px 16px', padding: 4 }}>
        {devices.map((d, i) => (
          <div key={d.n} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 16px', borderBottom: i < devices.length - 1 ? '1px solid var(--line)' : 'none' }}>
            <span style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--surface-sunk)', color: 'var(--ink-2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={d.n.includes('Phone') ? 'phone' : (d.n.includes('Chrome') ? 'globe' : 'card')} size={18} /></span>
            <div style={{ flex: 1 }}><div style={{ fontWeight: 600, fontSize: 14.5 }}>{d.n}</div><div className="muted" style={{ fontSize: 12 }}>{d.s}</div></div>
            {d.cur ? <span className="dot" style={{ color: 'var(--pos)' }} /> : <button className="chip" style={{ padding: '5px 10px', fontSize: 12, color: 'var(--rose)' }}>Remove</button>}
          </div>
        ))}
      </div>
      <div style={{ height: 20 }} />
    </div>
  );
}

export function ChangePinScreen({ nav }) {
  const [stage, setStage] = React.useState('new');
  const [pin, setPin] = React.useState('');
  const [first, setFirst] = React.useState('');
  const [err, setErr] = React.useState(false);
  const [done, setDone] = React.useState(false);
  if (done) return <Success title="Passcode changed" sub="Use your new 6-digit passcode next time you sign in." doneLabel="Done" onDone={() => nav.pop()} />;
  const press = (k) => {
    setErr(false);
    if (k === 'del') { setPin(p => p.slice(0, -1)); return; }
    const np = (pin + k).slice(0, 6);
    setPin(np);
    if (np.length === 6) {
      setTimeout(() => {
        if (stage === 'new') { setFirst(np); setPin(''); setStage('confirm'); }
        else { if (np === first) setDone(true); else { setErr(true); setPin(''); } }
      }, 150);
    }
  };
  return (
    <div className="screen-anim" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <PushHeader title="Change passcode" onBack={() => nav.pop()} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <span style={{ width: 60, height: 60, borderRadius: 18, background: 'var(--teal-100)', color: 'var(--teal-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="lock" size={28} /></span>
        <div style={{ fontWeight: 700, fontSize: 18, marginTop: 18 }}>{stage === 'new' ? 'Enter a new passcode' : 'Confirm passcode'}</div>
        <div className="muted" style={{ fontSize: 13, marginTop: 6 }}>{err ? <span style={{ color: 'var(--rose)', fontWeight: 600 }}>Passcodes don&apos;t match — try again</span> : 'Choose 6 digits you\u2019ll remember'}</div>
        <div style={{ display: 'flex', gap: 14, marginTop: 28 }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} style={{ width: 14, height: 14, borderRadius: 99, background: i < pin.length ? 'var(--teal-500)' : 'transparent', border: '2px solid ' + (i < pin.length ? 'var(--teal-500)' : 'var(--line-2)'), transition: 'all .15s' }} />
          ))}
        </div>
      </div>
      <div style={{ padding: '0 20px calc(24px + env(safe-area-inset-bottom))' }}>
        <Keypad onKey={press} />
      </div>
    </div>
  );
}

// ── Privacy ───────────────────────────────────────────────────────────────────
export function PrivacyScreen({ nav }) {
  const [insights, setInsights] = React.useState(true);
  const [partners, setPartners] = React.useState(false);
  const [marketing, setMarketing] = React.useState(false);
  const [analytics, setAnalytics] = React.useState(true);
  const [toast, showToast] = useToast();
  return (
    <div className="screen-anim">
      <PushHeader title="Privacy" onBack={() => nav.pop()} />
      <SecHead>Data &amp; personalisation</SecHead>
      <div className="card" style={{ margin: '0 20px 16px', padding: 4 }}>
        <ToggleRow icon="pie" label="Personalised insights" sub="Spending analysis & budgets" value={insights} onChange={setInsights} color="var(--gold-700)" bg="rgba(214,180,90,0.16)" />
        <ToggleRow icon="trend" label="Usage analytics" sub="Help improve Crescent One" value={analytics} onChange={setAnalytics} color="var(--gold-700)" bg="rgba(214,180,90,0.16)" last />
      </div>
      <SecHead>Sharing</SecHead>
      <div className="card" style={{ margin: '0 20px 16px', padding: 4 }}>
        <ToggleRow icon="globe" label="Share data with partners" sub="Never shared without consent" value={partners} onChange={setPartners} color="var(--sky)" bg="rgba(62,143,196,0.14)" />
        <ToggleRow icon="bell" label="Marketing communications" value={marketing} onChange={setMarketing} color="var(--sky)" bg="rgba(62,143,196,0.14)" last />
      </div>
      <SecHead>Your data</SecHead>
      <div className="card" style={{ margin: '0 20px 16px', padding: 4 }}>
        <NavRow icon="doc" label="Download my data" onClick={() => showToast('We\u2019ll email your data within 24h')} />
        <NavRow icon="lock" label="Close account" danger onClick={() => showToast('Visit a branch to close your account')} last />
      </div>
      <div className="muted" style={{ textAlign: 'center', fontSize: 11.5, padding: '0 30px 24px', lineHeight: 1.5 }}>Crescent One never sells your data. Read our Privacy Notice for full details.</div>
      {toast}
    </div>
  );
}

// ── Sharia preferences ────────────────────────────────────────────────────────
export function ShariaScreen({ nav }) {
  const [madhhab, setMadhhab] = React.useState('Shafi\u2019i');
  const [nisab, setNisab] = React.useState('Gold (85g)');
  const [standard, setStandard] = React.useState('AAOIFI');
  const [purify, setPurify] = React.useState(true);
  const [done, setDone] = React.useState(false);
  if (done) return <Success title="Preferences saved" sub="Your Sharia settings now guide zakat, screening and reminders." doneLabel="Back to profile" onDone={() => nav.pop()} />;
  return (
    <div className="screen-anim">
      <PushHeader title="Sharia preferences" onBack={() => nav.pop()} />
      <div style={{ padding: '0 20px' }}>
        <div className="hero" style={{ padding: 18, position: 'relative', marginBottom: 4 }}>
          <Pattern color="#fff" opacity={0.06} scale={58} />
          <div style={{ position: 'relative', display: 'flex', gap: 12, alignItems: 'center' }}>
            <span style={{ width: 44, height: 44, borderRadius: 13, background: 'rgba(255,255,255,0.16)', color: 'var(--gold-400)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="mosque" size={22} /></span>
            <div className="muted" style={{ fontSize: 13, color: 'var(--hero-ink-2)', lineHeight: 1.45 }}>Settings reviewed with our independent Sharia board.</div>
          </div>
        </div>
      </div>
      <SecHead>School of thought (madhhab)</SecHead>
      <div className="card" style={{ margin: '0 20px 16px', padding: 4 }}>
        {['Shafi\u2019i', 'Hanafi', 'Maliki', 'Hanbali'].map((m, i, a) => <RadioRow key={m} label={m} sel={madhhab === m} onClick={() => setMadhhab(m)} last={i === a.length - 1} />)}
      </div>
      <SecHead>Zakat nisab basis</SecHead>
      <div className="card" style={{ margin: '0 20px 16px', padding: 4 }}>
        <RadioRow label="Gold (85g)" sub="Higher threshold" sel={nisab === 'Gold (85g)'} onClick={() => setNisab('Gold (85g)')} />
        <RadioRow label="Silver (595g)" sub="Lower threshold — more inclusive" sel={nisab === 'Silver (595g)'} onClick={() => setNisab('Silver (595g)')} last />
      </div>
      <SecHead>Investment screening standard</SecHead>
      <div className="card" style={{ margin: '0 20px 16px', padding: 4 }}>
        <RadioRow label="AAOIFI" sub="Default · most widely adopted" sel={standard === 'AAOIFI'} onClick={() => setStandard('AAOIFI')} />
        <RadioRow label="Dow Jones Islamic" sel={standard === 'Dow Jones Islamic'} onClick={() => setStandard('Dow Jones Islamic')} last />
      </div>
      <div className="card" style={{ margin: '0 20px 16px', padding: 4 }}>
        <ToggleRow icon="give" label="Auto-purify income" sub="Donate any incidental non-halal gains" value={purify} onChange={setPurify} color="var(--gold-700)" bg="rgba(214,180,90,0.16)" last />
      </div>
      <div style={{ padding: '0 20px 8px' }}>
        <button className="btn btn-primary btn-block" onClick={() => setDone(true)}>Save preferences</button>
      </div>
      <div style={{ height: 20 }} />
    </div>
  );
}

// ── Language ──────────────────────────────────────────────────────────────────
export function LanguageScreen({ nav }) {
  const langs = [
    { n: 'English', s: 'English' },
    { n: 'Bahasa Melayu', s: 'Malay' },
    { n: '\u0627\u0644\u0639\u0631\u0628\u064a\u0629', s: 'Arabic' },
    { n: '\u4e2d\u6587', s: 'Chinese' },
    { n: '\u0ba4\u0bae\u0bbf\u0bb4\u0bcd', s: 'Tamil' },
  ];
  const [sel, setSel] = React.useState('English');
  return (
    <div className="screen-anim">
      <PushHeader title="Language" onBack={() => nav.pop()} />
      <div className="card" style={{ margin: '0 20px', padding: 4 }}>
        {langs.map((l, i, a) => (
          <div key={l.n} className="row" onClick={() => { setSel(l.n); setTimeout(() => nav.pop(), 240); }} style={{ borderTop: 'none', borderBottom: i < a.length - 1 ? '1px solid var(--line)' : 'none' }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 15.5 }}>{l.n}</div>
              <div className="muted" style={{ fontSize: 12.5 }}>{l.s}</div>
            </div>
            {sel === l.n && <Icon name="check" size={20} color="var(--teal-500)" stroke={3} />}
          </div>
        ))}
      </div>
      <div className="muted" style={{ textAlign: 'center', fontSize: 11.5, padding: '16px 30px', lineHeight: 1.5 }}>Right-to-left layout is applied automatically for Arabic.</div>
    </div>
  );
}

// ── Support ───────────────────────────────────────────────────────────────────
export function SupportScreen({ nav }) {
  const faqs = [
    { q: 'What makes Crescent One Sharia-compliant?', a: 'Every product is structured on Islamic contracts — Wadiah, Mudarabah and Murabaha — with no riba (interest). Our independent Sharia board reviews all activities quarterly against AAOIFI standards.' },
    { q: 'How is my profit-share calculated?', a: 'Your Mudarabah savings earn a share of real profit the bank generates from halal investments, split per your agreed ratio (70:30). Returns vary and are never a fixed interest rate.' },
    { q: 'Are my deposits protected?', a: 'Yes. Eligible deposits are protected by PIDM up to RM 250,000 per depositor.' },
    { q: 'How do I pay my zakat through the app?', a: 'Open Give → Pay zakat. We calculate 2.5% of your zakatable wealth and distribute it to your chosen authority or asnaf categories.' },
  ];
  const [open, setOpen] = React.useState(null);
  return (
    <div className="screen-anim">
      <PushHeader title="Help & support" onBack={() => nav.pop()} />
      <div style={{ padding: '0 20px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
        {[['send', 'Chat', () => nav.push('chat')], ['phone', 'Call 24/7', null], ['doc', 'Email', null]].map(([ic, lb, fn]) => (
          <button key={lb} onClick={fn || (() => {})} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: '16px 8px', borderRadius: 16, background: 'var(--surface)', border: '1px solid var(--line)', cursor: 'pointer', fontFamily: 'inherit', boxShadow: 'var(--shadow-card)' }}>
            <span style={{ width: 42, height: 42, borderRadius: 13, background: 'var(--teal-100)', color: 'var(--teal-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={ic} size={20} /></span>
            <span style={{ fontWeight: 600, fontSize: 12.5 }}>{lb}</span>
          </button>
        ))}
      </div>
      <SecHead>Popular questions</SecHead>
      <div className="card" style={{ margin: '0 20px', padding: 4 }}>
        {faqs.map((f, i) => (
          <div key={i} style={{ borderBottom: i < faqs.length - 1 ? '1px solid var(--line)' : 'none' }}>
            <div className="row" onClick={() => setOpen(open === i ? null : i)} style={{ borderTop: 'none' }}>
              <span style={{ flex: 1, fontWeight: 600, fontSize: 14.5 }}>{f.q}</span>
              <Icon name="chevD" size={18} color="var(--ink-3)" style={{ transform: open === i ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }} />
            </div>
            {open === i && <div className="muted" style={{ fontSize: 13.5, lineHeight: 1.55, padding: '0 16px 16px' }}>{f.a}</div>}
          </div>
        ))}
      </div>
      <div className="card" style={{ margin: '16px 20px', padding: 16, display: 'flex', gap: 13, alignItems: 'center' }}>
        <span style={{ width: 42, height: 42, borderRadius: 12, background: 'rgba(214,180,90,0.16)', color: 'var(--gold-700)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="phone" size={20} /></span>
        <div style={{ flex: 1 }}><div style={{ fontWeight: 700, fontSize: 14.5 }}>24/7 helpline</div><div className="muted" style={{ fontSize: 12.5 }}>1-300-CRESCENT · always free</div></div>
      </div>
      <div style={{ height: 12 }} />
    </div>
  );
}

export function SupportChatScreen({ nav }) {
  const [msgs, setMsgs] = React.useState([
    { me: false, t: 'Assalamu\u2019alaikum Aisha 👋 I\u2019m Layla from Crescent One. How can I help today?' },
  ]);
  const [val, setVal] = React.useState('');
  const endRef = React.useRef(null);
  React.useEffect(() => { if (endRef.current) endRef.current.scrollTop = endRef.current.scrollHeight; }, [msgs]);
  const send = () => {
    if (!val.trim()) return;
    const q = val.trim();
    setMsgs(m => [...m, { me: true, t: q }]);
    setVal('');
    setTimeout(() => setMsgs(m => [...m, { me: false, t: 'Thanks for reaching out — a specialist will pick this up in under 2 minutes, in shaa Allah. Anything else meanwhile?' }]), 700);
  };
  return (
    <div className="screen-anim" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <PushHeader title="Chat with us" onBack={() => nav.pop()} right={<span className="tag tag-halal" style={{ marginRight: 6 }}><span className="dot" style={{ color: 'var(--pos)' }} /> Online</span>} />
      <div ref={endRef} style={{ flex: 1, overflowY: 'auto', padding: '4px 18px 12px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {msgs.map((m, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: m.me ? 'flex-end' : 'flex-start' }}>
            <div style={{ maxWidth: '78%', padding: '11px 14px', borderRadius: m.me ? '18px 18px 4px 18px' : '18px 18px 18px 4px', fontSize: 14, lineHeight: 1.45, background: m.me ? 'var(--teal-600)' : 'var(--surface)', color: m.me ? '#fff' : 'var(--ink)', border: m.me ? 'none' : '1px solid var(--line)', boxShadow: 'var(--shadow-card)' }}>{m.t}</div>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '10px 16px calc(16px + env(safe-area-inset-bottom))', borderTop: '1px solid var(--line)', background: 'var(--bg)' }}>
        <input value={val} onChange={e => setVal(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} placeholder="Type a message\u2026" style={{ flex: 1, border: 'none', background: 'var(--surface-sunk)', borderRadius: 99, padding: '13px 16px', fontFamily: 'inherit', fontSize: 14.5, color: 'var(--ink)', outline: 'none' }} />
        <button onClick={send} style={{ width: 46, height: 46, borderRadius: 99, background: 'var(--teal-600)', color: '#fff', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Icon name="send" size={20} /></button>
      </div>
    </div>
  );
}

// ── Card limits ───────────────────────────────────────────────────────────────
export function CardLimitsScreen({ nav }) {
  const [daily, setDaily] = React.useState(5000);
  const [atm, setAtm] = React.useState(2000);
  const [online, setOnline] = React.useState(3000);
  const [intl, setIntl] = React.useState(true);
  const [done, setDone] = React.useState(false);
  if (done) return <Success title="Limits updated" sub="Your new spending limits are active immediately." doneLabel="Back to cards" onDone={() => nav.pop()} />;
  const LimitRow = ({ label, value, set, max, icon }) => (
    <div style={{ padding: '16px 18px', borderBottom: '1px solid var(--line)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 12 }}>
        <span style={{ width: 34, height: 34, borderRadius: 10, background: 'var(--teal-100)', color: 'var(--teal-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={icon} size={18} /></span>
        <span style={{ flex: 1, fontWeight: 600, fontSize: 14.5 }}>{label}</span>
        <span className="tnum" style={{ fontWeight: 700, fontSize: 15 }}>RM {fmt(value, { dp: 0 })}</span>
      </div>
      <input type="range" min="500" max={max} step="500" value={value} onChange={e => set(+e.target.value)} style={{ width: '100%', accentColor: 'var(--teal-500)', height: 4 }} />
    </div>
  );
  return (
    <div className="screen-anim">
      <PushHeader title="Spending limits" onBack={() => nav.pop()} />
      <div className="card" style={{ margin: '0 20px 16px', padding: 0 }}>
        <LimitRow label="Daily spending" value={daily} set={setDaily} max={20000} icon="card" />
        <LimitRow label="ATM withdrawal" value={atm} set={setAtm} max={5000} icon="topup" />
        <div style={{ padding: '16px 18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 12 }}>
            <span style={{ width: 34, height: 34, borderRadius: 10, background: 'var(--teal-100)', color: 'var(--teal-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="globe" size={18} /></span>
            <span style={{ flex: 1, fontWeight: 600, fontSize: 14.5 }}>Online &amp; e-commerce</span>
            <span className="tnum" style={{ fontWeight: 700, fontSize: 15 }}>RM {fmt(online, { dp: 0 })}</span>
          </div>
          <input type="range" min="500" max="10000" step="500" value={online} onChange={e => setOnline(+e.target.value)} style={{ width: '100%', accentColor: 'var(--teal-500)', height: 4 }} />
        </div>
      </div>
      <div className="card" style={{ margin: '0 20px 16px', padding: 4 }}>
        <ToggleRow icon="compass" label="Allow international use" sub="Block to limit fraud while at home" value={intl} onChange={setIntl} last />
      </div>
      <div style={{ padding: '0 20px 8px' }}>
        <button className="btn btn-primary btn-block" onClick={() => setDone(true)}>Save limits</button>
      </div>
      <div style={{ height: 20 }} />
    </div>
  );
}

// ── Apple Pay ─────────────────────────────────────────────────────────────────
export function ApplePayScreen({ nav }) {
  const card = DATA.cards[0];
  const [done, setDone] = React.useState(false);
  if (done) return <Success title="Added to Apple Wallet" sub={`Your ${card.name} is ready for contactless payments with Face ID.`} doneLabel="Done" onDone={() => nav.pop()} />;
  return (
    <div className="screen-anim">
      <PushHeader title="Add to Apple Pay" onBack={() => nav.pop()} />
      <div style={{ padding: '0 20px' }}>
        <div style={{ marginTop: 6 }}><BankCard card={card} frozen={false} /></div>
        <div className="card" style={{ marginTop: 18, padding: 4 }}>
          {[['Pay in stores', 'Hold your iPhone near any contactless reader', 'scan'], ['Pay online & in apps', 'Check out with a double-click and Face ID', 'globe'], ['Private & secure', 'Your real card number is never shared with merchants', 'shield']].map(([t, s, ic], i, a) => (
            <div key={t} style={{ display: 'flex', gap: 13, padding: '14px 16px', borderBottom: i < a.length - 1 ? '1px solid var(--line)' : 'none' }}>
              <span style={{ width: 34, height: 34, borderRadius: 10, background: 'var(--teal-100)', color: 'var(--teal-600)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Icon name={ic} size={18} /></span>
              <div><div style={{ fontWeight: 600, fontSize: 14 }}>{t}</div><div className="muted" style={{ fontSize: 12.5, marginTop: 1, lineHeight: 1.4 }}>{s}</div></div>
            </div>
          ))}
        </div>
        <button className="btn btn-block" style={{ marginTop: 20, background: '#000', color: '#fff' }} onClick={() => setDone(true)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M16.3 12.6c0-2 1.6-2.9 1.7-3-1-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7s-1.6-.7-2.6-.7c-1.3 0-2.6.8-3.2 2-1.4 2.4-.4 6 1 8 .7.9 1.4 2 2.5 2 1 0 1.3-.6 2.5-.6s1.5.6 2.6.6c1.1 0 1.7-1 2.4-1.9.8-1.1 1.1-2.1 1.1-2.2-.1 0-2.1-.8-2.1-3.1zM14.6 6.7c.5-.7.9-1.6.8-2.5-.8 0-1.8.5-2.4 1.2-.5.6-1 1.5-.8 2.4.9.1 1.8-.4 2.4-1.1z" /></svg>
          Add to Apple Wallet
        </button>
        <div style={{ height: 24 }} />
      </div>
    </div>
  );
}

// ── Qibla ─────────────────────────────────────────────────────────────────────
export function QiblaScreen({ nav }) {
  const heading = 292;
  return (
    <div className="screen-anim" style={{ height: '100%', background: 'radial-gradient(700px 520px at 50% 22%, #0E5A4F, #06302B 72%)', color: '#fff', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <style>{'@keyframes qiblaSway { 0%,100% { transform: rotate(-3deg); } 50% { transform: rotate(3deg); } }'}</style>
      <PushHeader title="Qibla" onBack={() => nav.pop()} light />
      <Pattern color="#fff" opacity={0.05} scale={64} />
      <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <div style={{ position: 'relative', width: 280, height: 280, animation: 'qiblaSway 5s ease-in-out infinite' }}>
          <div style={{ position: 'absolute', inset: 0, borderRadius: 99, border: '1.5px solid rgba(255,255,255,0.2)' }} />
          <div style={{ position: 'absolute', inset: 26, borderRadius: 99, border: '1px solid rgba(255,255,255,0.12)' }} />
          {Array.from({ length: 72 }).map((_, i) => (
            <span key={i} style={{ position: 'absolute', top: 4, left: '50%', width: i % 9 === 0 ? 2 : 1, height: i % 9 === 0 ? 14 : 8, background: i % 9 === 0 ? 'var(--gold-400)' : 'rgba(255,255,255,0.3)', transformOrigin: '50% 136px', transform: `translateX(-50%) rotate(${i * 5}deg)` }} />
          ))}
          {[['N', 0], ['E', 90], ['S', 180], ['W', 270]].map(([l, deg]) => (
            <span key={l} style={{ position: 'absolute', top: 22, left: '50%', transformOrigin: '50% 118px', transform: `translateX(-50%) rotate(${deg}deg)`, fontWeight: 700, fontSize: 15, color: l === 'N' ? 'var(--gold-300)' : 'rgba(255,255,255,0.7)' }}><span style={{ display: 'inline-block', transform: `rotate(${-deg}deg)` }}>{l}</span></span>
          ))}
          <div style={{ position: 'absolute', inset: 0, transform: `rotate(${heading}deg)` }}>
            <div style={{ position: 'absolute', top: 34, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span style={{ width: 44, height: 44, borderRadius: 14, background: 'linear-gradient(160deg,var(--gold-400),var(--gold-600))', color: '#3A2D08', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 6px 20px rgba(214,180,90,0.5)', transform: `rotate(${-heading}deg)` }}><Icon name="mosque" size={24} /></span>
              <span style={{ width: 0, height: 0, borderLeft: '8px solid transparent', borderRight: '8px solid transparent', borderBottom: '14px solid var(--gold-400)', marginTop: 4 }} />
            </div>
          </div>
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 16, height: 16, borderRadius: 99, background: '#fff', boxShadow: '0 0 0 5px rgba(255,255,255,0.12)' }} />
        </div>
        <div style={{ textAlign: 'center', marginTop: 30 }}>
          <div className="serif tnum" style={{ fontSize: 40, fontWeight: 600, color: 'var(--gold-300)' }}>{heading}°</div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, marginTop: 8, background: 'rgba(255,255,255,0.14)', borderRadius: 99, padding: '7px 16px', fontSize: 13, fontWeight: 600 }}>
            <Icon name="check" size={14} stroke={3} color="var(--gold-400)" /> Facing Qibla · NW
          </div>
          <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, marginTop: 12 }}>4,083 km to Masjid al-Haram, Makkah</div>
        </div>
      </div>
      <div style={{ position: 'relative', textAlign: 'center', padding: '0 30px calc(20px + env(safe-area-inset-bottom))', color: 'rgba(255,255,255,0.55)', fontSize: 12, lineHeight: 1.5 }}>
        Hold your phone flat and turn slowly until the crescent points up.
      </div>
    </div>
  );
}

// ── Receipt ───────────────────────────────────────────────────────────────────
export function ReceiptScreen({ nav, params }) {
  const t = DATA.transactions.find(x => x.id === params?.id) || DATA.transactions[0];
  const positive = t.amt > 0;
  const [toast, showToast] = useToast();
  const ref = 'CRS' + (1000000 + t.id * 7919);
  return (
    <div className="screen-anim" style={{ height: '100%' }}>
      <PushHeader title="Receipt" onBack={() => nav.pop()} />
      <div style={{ padding: '0 20px' }}>
        <div style={{ background: 'var(--surface)', borderRadius: 20, boxShadow: 'var(--shadow-float)', overflow: 'hidden', border: '1px solid var(--line)' }}>
          <div style={{ background: 'var(--hero-grad)', color: '#fff', padding: '22px 20px', textAlign: 'center', position: 'relative' }}>
            <Pattern color="#fff" opacity={0.08} scale={54} />
            <div style={{ position: 'relative' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><Crescent size={22} color="#fff" /><span style={{ fontWeight: 800, fontSize: 17 }}>Crescent One</span></div>
              <div style={{ opacity: 0.7, fontSize: 12.5, marginTop: 3 }}>Official transaction receipt</div>
            </div>
          </div>
          <div style={{ position: 'relative', height: 18, background: 'var(--surface)' }}>
            <div style={{ position: 'absolute', top: -9, left: -9, width: 18, height: 18, borderRadius: 99, background: 'var(--bg)' }} />
            <div style={{ position: 'absolute', top: -9, right: -9, width: 18, height: 18, borderRadius: 99, background: 'var(--bg)' }} />
            <div style={{ position: 'absolute', top: '50%', left: 14, right: 14, borderTop: '2px dashed var(--line-2)' }} />
          </div>
          <div style={{ padding: '8px 22px 24px', textAlign: 'center' }}>
            <div className="serif tnum" style={{ fontSize: 44, fontWeight: 600, color: positive ? 'var(--pos)' : 'var(--ink)' }}>{positive ? '+' : '\u2212'}<span style={{ fontSize: 22, opacity: 0.55 }}>RM </span>{fmt(Math.abs(t.amt))}</div>
            <span className="tag tag-halal" style={{ marginTop: 10 }}><Icon name="check" size={11} stroke={3} /> Completed</span>
            <div style={{ marginTop: 18, textAlign: 'left' }}>
              {[[positive ? 'Received from' : 'Paid to', t.name], ['Category', t.cat], ['Date & time', t.when], ['Reference', ref], ['Method', 'DuitNow · instant'], ['Fee', 'RM 0.00 — free']].map(([k, v], i, a) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '11px 0', borderBottom: i < a.length - 1 ? '1px solid var(--line)' : 'none', fontSize: 13.5 }}>
                  <span className="muted">{k}</span><span style={{ fontWeight: 600, textAlign: 'right', maxWidth: '60%' }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 12, marginTop: 18 }}>
          <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => showToast('Receipt shared')}><Icon name="send" size={18} /> Share</button>
          <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => showToast('Saved to Files')}><Icon name="doc" size={18} /> Save PDF</button>
        </div>
        <div style={{ height: 24 }} />
      </div>
      {toast}
    </div>
  );
}

// ── Pot add / withdraw ────────────────────────────────────────────────────────
export function PotAddScreen({ nav, params }) {
  const pot = DATA.pots.find(p => p.id === params?.id) || DATA.pots[0];
  const [done, setDone] = React.useState(false);
  const [amt, setAmt] = React.useState(0);
  if (done) return <Success amount={amt} title="Added to goal" sub={`${pot.name} · now RM ${fmt(pot.balance)} saved. No-riba Wadiah.`} doneLabel="Done" onDone={() => nav.pop()} />;
  return (
    <div className="screen-anim" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <PushHeader title={`Add to ${pot.name}`} onBack={() => nav.pop()} />
      <FlowAmount
        context={
          <div style={{ textAlign: 'center' }}>
            <span style={{ width: 52, height: 52, borderRadius: 16, background: pot.color + '1A', color: pot.color, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={pot.icon} size={24} /></span>
            <div className="muted" style={{ fontSize: 13, marginTop: 8 }}>From Wadiah · balance RM {fmt(DATA.account.balance)}</div>
          </div>
        }
        balanceLabel={`Goal RM ${fmt(pot.goal, { dp: 0 })}`}
        max={DATA.account.balance}
        cta="Add to goal"
        onConfirm={(n) => { pot.balance = Math.min(pot.goal, pot.balance + n); setAmt(n); setDone(true); }} />
    </div>
  );
}

export function PotWithdrawScreen({ nav, params }) {
  const pot = DATA.pots.find(p => p.id === params?.id) || DATA.pots[0];
  const [done, setDone] = React.useState(false);
  const [amt, setAmt] = React.useState(0);
  if (done) return <Success amount={amt} title="Moved to everyday" sub={`From ${pot.name} to your Wadiah account — instant, no penalty.`} doneLabel="Done" onDone={() => nav.pop()} />;
  return (
    <div className="screen-anim" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <PushHeader title={`Withdraw from ${pot.name}`} onBack={() => nav.pop()} />
      <FlowAmount
        context={
          <div style={{ textAlign: 'center' }}>
            <span style={{ width: 52, height: 52, borderRadius: 16, background: pot.color + '1A', color: pot.color, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={pot.icon} size={24} /></span>
            <div className="muted" style={{ fontSize: 13, marginTop: 8 }}>Available RM {fmt(pot.balance)}</div>
          </div>
        }
        max={pot.balance}
        cta="Withdraw to Wadiah"
        onConfirm={(n) => { pot.balance = Math.max(0, pot.balance - n); setAmt(n); setDone(true); }} />
    </div>
  );
}
