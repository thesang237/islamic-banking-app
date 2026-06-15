// crescent-misc.jsx — profile, prayer, notifications, zakat-pay, placeholders
// Exports: ProfileScreen, PrayerScreen, NotificationsScreen, ZakatPayScreen, PotScreen, Placeholder

function PrayerScreen({ nav }) {
  const p = DATA.prayer;
  const nextIdx = p.times.findIndex(t => t.name === p.next);
  return (
    <div className="screen-anim">
      <div className="hero" style={{ borderRadius: '0 0 28px 28px', paddingBottom: 24, position: 'relative' }}>
        <Pattern color="#fff" opacity={0.07} scale={64} />
        <div style={{ position: 'relative' }}>
          <PushHeader title="Prayer times" onBack={() => nav.pop()} light />
          <div style={{ textAlign: 'center', padding: '6px 20px 0' }}>
            <div className="amiri" style={{ fontSize: 26, color: 'var(--gold-300)' }}>{p.hijri.split(' ').slice(1).join(' ')}</div>
            <div style={{ fontWeight: 700, fontSize: 17, marginTop: 4 }}>{p.hijri}</div>
            <div style={{ color: 'var(--hero-ink-2)', fontSize: 13, marginTop: 2 }}>{p.greg} · {p.city}</div>
            <div style={{ marginTop: 18, display: 'inline-flex', flexDirection: 'column', alignItems: 'center', background: 'rgba(255,255,255,0.12)', borderRadius: 20, padding: '14px 28px' }}>
              <div style={{ color: 'var(--hero-ink-2)', fontSize: 12.5 }}>{p.next} in</div>
              <div className="serif tnum" style={{ fontSize: 38, fontWeight: 600, color: 'var(--gold-300)' }}>{p.countdown}</div>
            </div>
          </div>
        </div>
      </div>
      <div style={{ padding: '0 20px' }}>
        <div className="card" style={{ marginTop: 16, padding: 4 }}>
          {p.times.map((t, i) => (
            <div key={t.name} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '15px 16px', borderBottom: i < p.times.length - 1 ? '1px solid var(--line)' : 'none', background: i === nextIdx ? 'var(--teal-100)' : 'transparent', borderRadius: i === nextIdx ? 12 : 0 }}>
              <span style={{ width: 36, height: 36, borderRadius: 11, background: i === nextIdx ? 'var(--teal-600)' : 'var(--surface-sunk)', color: i === nextIdx ? '#fff' : 'var(--ink-3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={i === nextIdx ? 'mosque' : 'clock'} size={18} /></span>
              <span style={{ flex: 1, fontWeight: i === nextIdx ? 700 : 600, fontSize: 15.5, color: i === nextIdx ? 'var(--teal-800)' : 'var(--ink)' }}>{t.name}</span>
              {i === nextIdx && <span className="tag tag-halal" style={{ marginRight: 8 }}>Next</span>}
              <span className="tnum" style={{ fontWeight: 700, fontSize: 16 }}>{t.time}</span>
            </div>
          ))}
        </div>
        <div className="card" style={{ marginTop: 16, padding: 18, display: 'flex', gap: 14, alignItems: 'center' }}>
          <div style={{ position: 'relative', width: 60, height: 60 }}>
            <div style={{ position: 'absolute', inset: 0, borderRadius: 99, border: '2px solid var(--line-2)' }} />
            <div style={{ position: 'absolute', top: '50%', left: '50%', width: 2, height: 26, background: 'var(--rose)', transformOrigin: 'bottom center', transform: 'translate(-50%,-100%) rotate(42deg)', borderRadius: 2 }} />
            <div style={{ position: 'absolute', top: 4, left: '50%', transform: 'translateX(-50%)', fontSize: 9, fontWeight: 700, color: 'var(--ink-3)' }}>N</div>
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 6, height: 6, borderRadius: 99, background: 'var(--ink)' }} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 15 }}>Qibla direction</div>
            <div className="muted" style={{ fontSize: 12.5 }}>292° NW · 4,083 km to Makkah</div>
          </div>
          <button className="chip" onClick={() => nav.push('qibla')}><Icon name="compass" size={15} /> Open</button>
        </div>
        <div style={{ height: 20 }} />
      </div>
    </div>
  );
}

function ProfileScreen({ nav, tweak }) {
  const Group = ({ children }) => <div className="card" style={{ margin: '0 20px 16px', padding: 4 }}>{children}</div>;
  const Item = ({ icon, label, detail, color = 'var(--teal-600)', bg = 'var(--teal-100)', onClick, last, danger }) => (
    <div className="row" onClick={onClick} style={{ borderTop: 'none' }}>
      <span style={{ width: 36, height: 36, borderRadius: 10, background: danger ? 'var(--rose-bg)' : bg, color: danger ? 'var(--rose)' : color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={icon} size={19} /></span>
      <span style={{ flex: 1, fontWeight: 600, fontSize: 15, color: danger ? 'var(--rose)' : 'var(--ink)' }}>{label}</span>
      {detail && <span className="muted" style={{ fontSize: 13.5 }}>{detail}</span>}
      <Icon name="chevR" size={17} color="var(--ink-3)" />
    </div>
  );
  return (
    <div className="screen-anim">
      <PushHeader title="Profile" onBack={() => nav.pop()} />
      <div style={{ textAlign: 'center', padding: '0 20px 8px' }}>
        <Avatar color={DATA.user.avatar} size={84} radius={26} initials={DATA.user.initials} />
        <div style={{ fontWeight: 800, fontSize: 21, marginTop: 12 }}>{DATA.user.name}</div>
        <div className="muted" style={{ fontSize: 13.5 }}>{DATA.user.city} · aisha@crescent.my</div>
        <span className="tag tag-gold" style={{ marginTop: 10 }}><Icon name="star" size={11} /> {DATA.user.member}</span>
      </div>
      <div style={{ height: 18 }} />
      <Group>
        <Item icon="user" label="Personal details" onClick={() => nav.push('personal')} />
        <Item icon="shield" label="Security & Face ID" onClick={() => nav.push('security')} />
        <Item icon="lock" label="Privacy" onClick={() => nav.push('privacy')} />
      </Group>
      <Group>
        <Item icon="mosque" label="Sharia preferences" detail="AAOIFI" color="var(--gold-700)" bg="rgba(214,180,90,0.16)" onClick={() => nav.push('sharia')} />
        <Item icon="zakat" label="Zakat settings" detail="Auto" color="var(--gold-700)" bg="rgba(214,180,90,0.16)" onClick={() => nav.push('zakat-calc')} />
        <Item icon="give" label="My causes" detail="6" color="var(--gold-700)" bg="rgba(214,180,90,0.16)" onClick={() => nav.go('give')} />
      </Group>
      <Group>
        <Item icon="globe" label="Language" detail="English" color="var(--sky)" bg="rgba(62,143,196,0.14)" onClick={() => nav.push('language')} />
        <Item icon="bell" label="Notifications" color="var(--sky)" bg="rgba(62,143,196,0.14)" onClick={() => nav.push('notifications')} />
        <Item icon="phone" label="Help & support" color="var(--sky)" bg="rgba(62,143,196,0.14)" onClick={() => nav.push('support')} />
      </Group>
      <Group>
        <Item icon="lock" label="Sign out" danger onClick={() => nav.signOut()} />
      </Group>
      <div className="muted" style={{ textAlign: 'center', fontSize: 12, paddingBottom: 24 }}>Crescent One · v1.0 · Demo concept<br />Licensed Islamic digital bank (illustrative)</div>
    </div>
  );
}

function NotificationsScreen({ nav }) {
  const items = [
    { icon: 'arrowDown', color: '#1C8F6B', t: 'Salary received', s: 'RM 9,800.00 from Petronas', w: '2h ago' },
    { icon: 'zakat', color: '#0E5A4F', t: 'Zakat reminder', s: 'Your haul completes in 79 days. Estimated zakat RM 1,784.', w: 'Today' },
    { icon: 'grow', color: '#BF9636', t: 'Mudarabah profit paid', s: '+RM 64.18 profit-share credited', w: 'Yesterday' },
    { icon: 'mosque', color: '#11725F', t: 'Maghrib in 20 minutes', s: 'Kuala Lumpur · 19:24', w: 'Yesterday' },
    { icon: 'give', color: '#C75C5C', t: 'Donation receipt', s: 'RM 50 to Surau Al-Hidayah — Jazakallah khair', w: 'Mon' },
  ];
  return (
    <div className="screen-anim">
      <PushHeader title="Notifications" onBack={() => nav.pop()} />
      <div className="card" style={{ margin: '0 20px' }}>
        {items.map((n, i) => (
          <div key={i} className="row" style={{ alignItems: 'flex-start' }}>
            <span style={{ width: 42, height: 42, borderRadius: 12, background: n.color + '1A', color: n.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Icon name={n.icon} size={20} /></span>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ fontWeight: 700, fontSize: 14.5 }}>{n.t}</span><span className="muted" style={{ fontSize: 11.5 }}>{n.w}</span></div>
              <div className="muted" style={{ fontSize: 13, marginTop: 2, lineHeight: 1.45 }}>{n.s}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ height: 20 }} />
    </div>
  );
}

function ZakatPayScreen({ nav }) {
  const z = DATA.zakat;
  const [done, setDone] = React.useState(false);
  const [pick, setPick] = React.useState(0);
  if (done) return <Success amount={z.due} title="Zakat paid" doneLabel="Done" sub="May Allah accept it. Distributed to verified asnaf via your local zakat authority." onDone={() => nav.go('give')} />;
  return (
    <div className="screen-anim">
      <PushHeader title="Pay zakat" onBack={() => nav.pop()} />
      <div style={{ padding: '0 20px' }}>
        <div className="card" style={{ padding: 22, textAlign: 'center' }}>
          <div className="muted" style={{ fontSize: 13 }}>Zakat payable</div>
          <div className="serif tnum" style={{ fontSize: 48, fontWeight: 600, margin: '4px 0' }}>RM {fmt(z.due)}</div>
          <div className="muted" style={{ fontSize: 12.5 }}>2.5% of RM {fmt(z.zakatableAssets)}</div>
        </div>
        <div className="sec-head" style={{ padding: 0, marginTop: 20 }}><h3>Distribute to</h3></div>
        <div className="card" style={{ padding: 4, marginTop: 4 }}>
          {[['Lembaga Zakat Selangor', 'Official authority'], ['Asnaf — the 8 categories', 'Auto-allocated'], ['Local masjid fund', 'Direct']].map(([t, s], i, arr) => (
            <div key={t} className="row" onClick={() => setPick(i)} style={{ borderTop: i ? '1px solid var(--line)' : 'none' }}>
              <span style={{ width: 38, height: 38, borderRadius: 11, background: 'var(--teal-100)', color: 'var(--teal-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="mosque" size={19} /></span>
              <div style={{ flex: 1 }}><div style={{ fontWeight: 600, fontSize: 14.5 }}>{t}</div><div className="muted" style={{ fontSize: 12 }}>{s}</div></div>
              <span style={{ width: 22, height: 22, borderRadius: 99, border: '2px solid ' + (pick === i ? 'var(--teal-500)' : 'var(--line-2)'), background: pick === i ? 'var(--teal-500)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{pick === i && <Icon name="check" size={12} color="#fff" stroke={3} />}</span>
            </div>
          ))}
        </div>
        <button className="btn btn-primary btn-block" style={{ marginTop: 20 }} onClick={() => setDone(true)}><Icon name="fingerprint" size={19} /> Confirm payment</button>
        <div style={{ height: 20 }} />
      </div>
    </div>
  );
}

function PotScreen({ nav, params }) {
  const pot = DATA.pots.find(p => p.id === params.id) || DATA.pots[0];
  const pct = Math.round(pot.balance / pot.goal * 100);
  return (
    <div className="screen-anim">
      <PushHeader title={pot.name} onBack={() => nav.pop()} />
      <div style={{ padding: '0 20px' }}>
        <div className="hero" style={{ padding: 24, textAlign: 'center', position: 'relative' }}>
          <Pattern color="#fff" opacity={0.06} scale={58} />
          <div style={{ position: 'relative' }}>
            <span style={{ width: 54, height: 54, borderRadius: 16, background: 'rgba(255,255,255,0.16)', color: 'var(--gold-300)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={pot.icon} size={26} /></span>
            <div className="serif tnum" style={{ fontSize: 44, fontWeight: 600, marginTop: 14 }}><span style={{ fontSize: 22, opacity: 0.6 }}>RM </span>{fmt(pot.balance)}</div>
            <div style={{ color: 'var(--hero-ink-2)', fontSize: 13, marginTop: 2 }}>of RM {fmt(pot.goal, { dp: 0 })} goal · {pct}%</div>
            <div style={{ height: 8, borderRadius: 99, background: 'rgba(255,255,255,0.2)', overflow: 'hidden', marginTop: 16 }}><i style={{ display: 'block', height: '100%', width: pct + '%', background: 'linear-gradient(90deg,var(--gold-400),var(--gold-500))', borderRadius: 99 }} /></div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 12, marginTop: 18 }}>
          <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => nav.push('pot-withdraw', { id: pot.id })}><Icon name="arrowUp" size={18} /> Withdraw</button>
          <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => nav.push('pot-add', { id: pot.id })}><Icon name="plus" size={18} /> Add funds</button>
        </div>
        <div className="card" style={{ marginTop: 18, padding: 18, display: 'flex', gap: 13, alignItems: 'center' }}>
          <span style={{ width: 42, height: 42, borderRadius: 12, background: 'var(--teal-100)', color: 'var(--teal-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="swap" size={20} /></span>
          <div style={{ flex: 1 }}><div style={{ fontWeight: 700, fontSize: 14.5 }}>Auto-save RM 400/month</div><div className="muted" style={{ fontSize: 12.5 }}>On track to reach goal by Mar 2027</div></div>
        </div>
        <div style={{ height: 20 }} />
      </div>
    </div>
  );
}

function Placeholder({ nav, title, icon = 'settings', note }) {
  return (
    <div className="screen-anim" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <PushHeader title={title} onBack={() => nav.pop()} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 36, textAlign: 'center' }}>
        <div style={{ width: 88, height: 88, borderRadius: 28, background: 'var(--teal-100)', color: 'var(--teal-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={icon} size={42} /></div>
        <div style={{ fontWeight: 700, fontSize: 19, marginTop: 22 }}>{title}</div>
        <div className="muted" style={{ fontSize: 14, marginTop: 8, maxWidth: 260, lineHeight: 1.5 }}>{note || 'This flow is part of the concept and would be fully built out in production.'}</div>
        <button className="btn btn-primary" style={{ marginTop: 26, minWidth: 180 }} onClick={() => nav.pop()}>Back</button>
      </div>
    </div>
  );
}

Object.assign(window, { PrayerScreen, ProfileScreen, NotificationsScreen, ZakatPayScreen, PotScreen, Placeholder });
