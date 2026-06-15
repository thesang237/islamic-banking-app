// crescent-fancy-app.jsx — fancy phone frame, router with directional
// transitions, ripple engine, fancy tab bar, FX tweaks, root.

const FANCY_ACCENTS = {
  Emerald: { c700: '#0E5A4F', c600: '#11725F', c500: '#178E78', c400: '#2BB89D', c100: '#D7F3EC',
    grad: 'linear-gradient(150deg,#0E5A4F,#0A463E 48%,#06302B)' },
  Sapphire: { c700: '#143F7A', c600: '#1E5BAE', c500: '#2D77D6', c400: '#5FA3F0', c100: '#DBEAFB',
    grad: 'linear-gradient(150deg,#1E5BAE,#143F7A 48%,#0C2750)' },
  Royal: { c700: '#4A2E78', c600: '#5E3C97', c500: '#7A53C2', c400: '#A485E0', c100: '#ECE3FA',
    grad: 'linear-gradient(150deg,#5E3C97,#3F2A6B 48%,#281846)' },
  Amber: { c700: '#8A5A12', c600: '#B07A1E', c500: '#D29A2E', c400: '#E8BE5E', c100: '#FBEFD3',
    grad: 'linear-gradient(150deg,#7A4F12,#5C3A0E 48%,#3A2408)' },
  Ruby: { c700: '#8E1F2E', c600: '#B02A3C', c500: '#D03A4E', c400: '#E66E7E', c100: '#FADDE1',
    grad: 'linear-gradient(150deg,#B02A3C,#7C1C2A 48%,#4A0F1A)' },
  Coral: { c700: '#A8472E', c600: '#C75A3C', c500: '#E0714F', c400: '#EE9A7E', c100: '#FBE4DC',
    grad: 'linear-gradient(150deg,#C75A3C,#93402A 48%,#5C2718)' },
  Burgundy: { c700: '#5C1A30', c600: '#7A2240', c500: '#9C2F54', c400: '#C4607F', c100: '#F5DCE5',
    grad: 'linear-gradient(150deg,#7A2240,#581730 48%,#360D1E)' },
  Indigo: { c700: '#2E3B8E', c600: '#3D4DB7', c500: '#5163D6', c400: '#8290E8', c100: '#E0E4FA',
    grad: 'linear-gradient(150deg,#3D4DB7,#2A3580 48%,#1A2052)' },
  Midnight: { c700: '#16203A', c600: '#1F2D52', c500: '#2C3F70', c400: '#5C719F', c100: '#DDE3EF',
    grad: 'linear-gradient(150deg,#1F2D52,#16203A 48%,#0C1224)' },
  Forest: { c700: '#1F4D2E', c600: '#2D6A3F', c500: '#3A8650', c400: '#6BB082', c100: '#DCEFE2',
    grad: 'linear-gradient(150deg,#2D6A3F,#1F4D2E 48%,#11301B)' },
  Olive: { c700: '#55621F', c600: '#6B7A2A', c500: '#859938', c400: '#ABBD68', c100: '#EDF1D9',
    grad: 'linear-gradient(150deg,#6B7A2A,#4C581E 48%,#2E3511)' },
  Slate: { c700: '#36434E', c600: '#465866', c500: '#5A7080', c400: '#8CA0AE', c100: '#E3E9ED',
    grad: 'linear-gradient(150deg,#465866,#33414C 48%,#1F2930)' },
  Copper: { c700: '#8A4F26', c600: '#A86430', c500: '#C47B3F, c400: #DCA371'.split(', c400: ')[0], c400: '#DCA371', c100: '#F8E8DA',
    grad: 'linear-gradient(150deg,#A86430,#7C4920 48%,#4E2C12)' },
  Turquoise: { c700: '#0E6B6B', c600: '#138787', c500: '#1AA6A4', c400: '#4FC9C6', c100: '#D8F2F1',
    grad: 'linear-gradient(150deg,#138787,#0D6363 48%,#063C3C)' }
};

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "dark": false,
  "accent": "Emerald",
  "serifBalance": true,
  "pattern": true,
  "fontSize": 100,
  "fx": "Full",
  "fxSpeed": 100,
  "fxGlow": true,
  "fxDust": true,
  "fxTilt": true,
  "fxCount": true,
  "fxRipple": true,
  "fxPattern": true
} /*EDITMODE-END*/;

function fancyAccentVars(name) {
  const a = FANCY_ACCENTS[name] || FANCY_ACCENTS.Emerald;
  return {
    '--teal-700': a.c700, '--teal-600': a.c600, '--teal-500': a.c500,
    '--teal-400': a.c400, '--teal-100': a.c100, '--hero-grad': a.grad
  };
}

// ---- Phone frame ----
function FancyPhone({ statusDark, children }) {
  return (
    <div style={{ width: 402, height: 874, borderRadius: 52, position: 'relative',
      background: '#000', padding: 5, boxShadow: '0 50px 100px rgba(0,0,0,0.5), 0 0 0 2px #1a1a1a' }}>
      <div style={{ width: '100%', height: '100%', borderRadius: 47, overflow: 'hidden', position: 'relative', background: 'var(--bg)' }}>
        <div style={{ position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)', width: 126, height: 36, borderRadius: 24, background: '#000', zIndex: 200 }} />
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 150, pointerEvents: 'none' }}>
          <IOSStatusBar dark={statusDark} />
        </div>
        <div style={{ width: '100%', height: '100%' }}>{children}</div>
        <div style={{ position: 'absolute', bottom: 8, left: 0, right: 0, zIndex: 210, display: 'flex', justifyContent: 'center', pointerEvents: 'none' }}>
          <div style={{ width: 139, height: 5, borderRadius: 99, background: statusDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.28)' }} />
        </div>
      </div>
    </div>
  );
}

function FancyTab({ id, icon, label, active, fillable, onClick }) {
  return (
    <button className={'tab ' + (active ? 'active' : '')} onClick={onClick}>
      <Icon name={icon} size={23} stroke={active ? 2.4 : 2} fill={fillable && active ? 'currentColor' : 'none'} />
      <span>{label}</span>
      <span className="fx-tabdot"></span>
    </button>
  );
}

function FancyTabBar({ tab, onTab, onFab }) {
  return (
    <div className="tabbar">
      <FancyTab id="home" icon="home" label="Home" fillable active={tab === 'home'} onClick={() => onTab('home')} />
      <FancyTab id="cards" icon="card" label="Cards" active={tab === 'cards'} onClick={() => onTab('cards')} />
      <div className="tab-fab">
        <button className="fab" onClick={onFab} aria-label="Pay">
          <Icon name="scan" size={24} color="#fff" />
        </button>
      </div>
      <FancyTab id="grow" icon="grow" label="Grow" active={tab === 'grow'} onClick={() => onTab('grow')} />
      <FancyTab id="give" icon="give" label="Give" fillable active={tab === 'give'} onClick={() => onTab('give')} />
    </div>
  );
}

const FANCY_LIGHT_TOP = { home: true, prayer: true, scan: true, qibla: true };
function fancyIsStatusDark(route) { return !!FANCY_LIGHT_TOP[route]; }

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [booted, setBooted] = React.useState(() => localStorage.getItem('crescent_booted') === '1');
  const [tab, setTab] = React.useState(() => localStorage.getItem('crescent_tab') || 'home');
  const [stack, setStack] = React.useState([]);
  const [statusOverride, setStatusOverride] = React.useState(null);
  const [payOpen, setPayOpen] = React.useState(false);
  const dirRef = React.useRef('tab');     // 'push' | 'pop' | 'tab'
  const rootRef = React.useRef(null);

  React.useEffect(() => { localStorage.setItem('crescent_tab', tab); }, [tab]);

  const top = stack[stack.length - 1];
  const route = top ? top.name : tab;

  React.useEffect(() => { setStatusOverride(null); }, [route, stack.length]);

  const nav = React.useMemo(() => ({
    push: (name, params) => { dirRef.current = 'push'; setStack((s) => [...s, { name, params: params || {} }]); },
    pop: () => { dirRef.current = 'pop'; setStack((s) => s.slice(0, -1)); },
    go: (tb) => { dirRef.current = 'tab'; setStack([]); setTab(tb); },
    status: (b) => setStatusOverride(b),
    signOut: () => { localStorage.removeItem('crescent_booted'); setStack([]); setBooted(false); }
  }), []);

  const finishOnboarding = () => { localStorage.setItem('crescent_booted', '1'); setBooted(true); setStatusOverride(null); };

  // ---- FX state (read by overrides + primitives at render time) ----
  const fxOn = t.fx !== 'Off';
  const fxFull = t.fx === 'Full';
  window.__FX = {
    on: fxOn, full: fxFull,
    amp: fxFull ? 1 : 0.55,
    dur: 100 / (t.fxSpeed || 100),
    glow: !!t.fxGlow, dust: !!t.fxDust, tilt: !!t.fxTilt,
    count: !!t.fxCount, ripple: !!t.fxRipple, patanim: !!t.fxPattern,
  };

  // ambient aura behind the phone
  React.useEffect(() => {
    document.body.dataset.fx = fxOn ? t.fx.toLowerCase() : 'off';
  }, [t.fx, fxOn]);

  // ---- ripple engine ----
  React.useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const onDown = (e) => {
      const fx = window.__FX || {};
      if (!fx.on || !fx.ripple) return;
      const tgt = e.target.closest('button, .row');
      if (!tgt || !el.contains(tgt)) return;
      const r = tgt.getBoundingClientRect();
      const sc = (r.width / tgt.offsetWidth) || 1; // compensate stage scaling
      const d = Math.max(tgt.offsetWidth, tgt.offsetHeight) * 2.2;
      const s = document.createElement('span');
      const light = tgt.classList.contains('btn-primary') || tgt.classList.contains('btn-gold')
        || tgt.classList.contains('fab') || !!tgt.closest('.hero');
      s.className = 'fx-ripple' + (light ? ' fx-ripple-light' : '');
      s.style.left = ((e.clientX - r.left) / sc - d / 2) + 'px';
      s.style.top = ((e.clientY - r.top) / sc - d / 2) + 'px';
      s.style.width = s.style.height = d + 'px';
      tgt.appendChild(s);
      s.addEventListener('animationend', () => s.remove());
    };
    el.addEventListener('pointerdown', onDown);
    return () => el.removeEventListener('pointerdown', onDown);
  }, []);

  // ---- render a pushed screen ----
  function renderRoute(name, params) {
    switch (name) {
      case 'transfer': return <TransferScreen nav={nav} />;
      case 'request': return <RequestScreen nav={nav} />;
      case 'transactions': return <TransactionsScreen nav={nav} />;
      case 'txn': return <TxnDetailScreen nav={nav} params={params} />;
      case 'insights': return <InsightsScreen nav={nav} />;
      case 'halal': return <HalalScreen nav={nav} />;
      case 'donate': return <DonateScreen nav={nav} params={params} />;
      case 'zakat-calc': return <ZakatCalcScreen nav={nav} />;
      case 'zakat-pay': return <ZakatPayScreen nav={nav} />;
      case 'prayer': return <PrayerScreen nav={nav} />;
      case 'profile': return <ProfileScreen nav={nav} />;
      case 'notifications': return <NotificationsScreen nav={nav} />;
      case 'pot': return <PotScreen nav={nav} params={params} />;
      case 'scan': return <ScanScreen nav={nav} />;
      case 'all-causes': return <AllCausesScreen nav={nav} />;
      case 'newpot': return <NewPotScreen nav={nav} />;
      case 'addcard': return <AddCardScreen nav={nav} />;
      case 'report': return <ReportCardScreen nav={nav} />;
      case 'withdraw': return <WithdrawScreen nav={nav} />;
      case 'topup-savings': return <TopupSavingsScreen nav={nav} />;
      case 'invest-new': return <InvestNewScreen nav={nav} />;
      case 'personal': return <PersonalDetailsScreen nav={nav} />;
      case 'security': return <SecurityScreen nav={nav} />;
      case 'changepin': return <ChangePinScreen nav={nav} />;
      case 'privacy': return <PrivacyScreen nav={nav} />;
      case 'sharia': return <ShariaScreen nav={nav} />;
      case 'language': return <LanguageScreen nav={nav} />;
      case 'support': return <SupportScreen nav={nav} />;
      case 'chat': return <SupportChatScreen nav={nav} />;
      case 'limits': return <CardLimitsScreen nav={nav} />;
      case 'applepay': return <ApplePayScreen nav={nav} />;
      case 'qibla': return <QiblaScreen nav={nav} />;
      case 'receipt': return <ReceiptScreen nav={nav} params={params} />;
      case 'pot-add': return <PotAddScreen nav={nav} params={params} />;
      case 'pot-withdraw': return <PotWithdrawScreen nav={nav} params={params} />;
      default: return <Placeholder nav={nav} title="Coming soon" />;
    }
  }

  function renderTab() {
    switch (tab) {
      case 'home': return <HomeScreen nav={nav} />;
      case 'cards': return <CardsScreen nav={nav} />;
      case 'grow': return <GrowScreen nav={nav} />;
      case 'give': return <GiveScreen nav={nav} />;
      default: return <HomeScreen nav={nav} />;
    }
  }

  const statusDark = booted ? (statusOverride != null ? statusOverride : fancyIsStatusDark(route)) : statusOverride;
  const appVars = {
    ...fancyAccentVars(t.accent),
    '--fxd': (100 / (t.fxSpeed || 100)).toFixed(3),
    '--fxamp': fxFull ? 1 : 0.55,
  };
  const appCls = 'app' + (t.pattern ? '' : ' no-pattern') + (t.serifBalance ? '' : ' no-serif');
  const rootCls = (fxOn ? 'fx-on' : '')
    + (fxOn && !t.fxGlow ? ' fxno-glow' : '')
    + (fxOn && !t.fxPattern ? ' fxno-patanim' : '');

  return (
    <div ref={rootRef} className={rootCls} data-fx={t.fx.toLowerCase()} data-theme={t.dark ? 'dark' : 'light'} style={appVars}>
      <FancyPhone statusDark={statusDark}>
        <div className={appCls} style={{ zoom: t.fontSize / 100 }}>
          {!booted ?
            <Onboarding onDone={finishOnboarding} setStatus={setStatusOverride} key="ob" /> :
            <>
              <div className={'screen' + (fxOn ? ' fx-nav-' + dirRef.current : '')} key={route + (top ? top.k : '')}>
                {top ? renderRoute(top.name, top.params) : renderTab()}
              </div>
              {stack.length === 0 && <FancyTabBar tab={tab} onTab={(tb) => nav.go(tb)} onFab={() => setPayOpen(true)} />}
            </>
          }

          {payOpen &&
            <Sheet title="Pay & transfer" onClose={() => setPayOpen(false)}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, paddingBottom: 8 }}>
                {[['scan', 'Scan QR', 'scan'], ['send', 'Send money', 'transfer'], ['request', 'Request', 'request'], ['bill', 'Pay bills', 'scan'], ['zakat', 'Pay zakat', 'zakat-pay'], ['give', 'Donate', 'give']].map(([ic, label, target]) =>
                  <button key={label} onClick={() => { setPayOpen(false); if (target === 'give') nav.go('give'); else nav.push(target); }}
                    style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start', padding: 16, borderRadius: 18, background: 'var(--surface-2)', border: '1px solid var(--line)', cursor: 'pointer', fontFamily: 'inherit' }}>
                    <span style={{ width: 44, height: 44, borderRadius: 13, background: 'var(--teal-100)', color: 'var(--teal-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={ic} size={22} /></span>
                    <span style={{ fontWeight: 700, fontSize: 14.5 }}>{label}</span>
                  </button>
                )}
              </div>
            </Sheet>
          }
        </div>
      </FancyPhone>

      {/* Tweaks */}
      <TweaksPanel>
        <TweakSection label="Theme" />
        <TweakToggle label="Dark mode" value={t.dark} onChange={(v) => setTweak('dark', v)} />
        <TweakColor label="Accent" value={FANCY_ACCENTS[t.accent].c600}
          options={Object.keys(FANCY_ACCENTS).map((k) => FANCY_ACCENTS[k].c600)}
          onChange={(hex) => { const k = Object.keys(FANCY_ACCENTS).find((n) => FANCY_ACCENTS[n].c600 === hex); setTweak('accent', k); }} />
        <TweakToggle label="Geometric pattern" value={t.pattern} onChange={(v) => setTweak('pattern', v)} />

        <TweakSection label="Motion" />
        <TweakRadio label="Animation" value={t.fx} options={['Off', 'Subtle', 'Full']} onChange={(v) => setTweak('fx', v)} />
        <TweakSlider label="Speed" value={t.fxSpeed} min={60} max={150} step={10} unit="%" onChange={(v) => setTweak('fxSpeed', v)} />

        <TweakSection label="Effects" />
        <TweakToggle label="Glow & shimmer" value={t.fxGlow} onChange={(v) => setTweak('fxGlow', v)} />
        <TweakToggle label="Gold dust" value={t.fxDust} onChange={(v) => setTweak('fxDust', v)} />
        <TweakToggle label="3D card tilt" value={t.fxTilt} onChange={(v) => setTweak('fxTilt', v)} />
        <TweakToggle label="Count-up numbers" value={t.fxCount} onChange={(v) => setTweak('fxCount', v)} />
        <TweakToggle label="Touch ripple" value={t.fxRipple} onChange={(v) => setTweak('fxRipple', v)} />
        <TweakToggle label="Pattern motion" value={t.fxPattern} onChange={(v) => setTweak('fxPattern', v)} />

        <TweakSection label="Typography" />
        <TweakToggle label="Serif balances" value={t.serifBalance} onChange={(v) => setTweak('serifBalance', v)} />
        <TweakSlider label="Text size" value={t.fontSize} min={90} max={112} step={2} unit="%" onChange={(v) => setTweak('fontSize', v)} />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
