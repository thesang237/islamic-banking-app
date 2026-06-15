// crescent-fancy-app-id.jsx — Indonesian Fancy App root
// Merah Saga palette, Indonesian tab labels, separate localStorage keys

const FANCY_ACCENTS_ID = {
  Merah: {
    c700: '#710E1F', c600: '#921628', c500: '#B51E36', c400: '#D4455A', c100: '#FCEDF0',
    grad: 'linear-gradient(150deg,#710E1F,#5A0B17 48%,#380711)',
  },
  Hijau: {
    c700: '#0E5A4F', c600: '#11725F', c500: '#178E78', c400: '#2BB89D', c100: '#D7F3EC',
    grad: 'linear-gradient(150deg,#0E5A4F,#0A463E 48%,#06302B)',
  },
  Safir: {
    c700: '#143F7A', c600: '#1E5BAE', c500: '#2D77D6', c400: '#5FA3F0', c100: '#DBEAFB',
    grad: 'linear-gradient(150deg,#1E5BAE,#143F7A 48%,#0C2750)',
  },
  Ungu: {
    c700: '#4A2E78', c600: '#5E3C97', c500: '#7A53C2', c400: '#A485E0', c100: '#ECE3FA',
    grad: 'linear-gradient(150deg,#5E3C97,#3F2A6B 48%,#281846)',
  },
};

const TWEAK_DEFAULTS_ID = {
  "dark": false,
  "accent": "Merah",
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
  "fxPattern": true,
};

function fancyAccentVarsID(name) {
  const a = FANCY_ACCENTS_ID[name] || FANCY_ACCENTS_ID.Merah;
  return {
    '--teal-700': a.c700, '--teal-600': a.c600, '--teal-500': a.c500,
    '--teal-400': a.c400, '--teal-100': a.c100, '--hero-grad': a.grad,
  };
}

function IDPhone({ statusDark, children }) {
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

function IDTab({ icon, label, active, fillable, onClick }) {
  return (
    <button className={'tab ' + (active ? 'active' : '')} onClick={onClick}>
      <Icon name={icon} size={23} stroke={active ? 2.4 : 2} fill={fillable && active ? 'currentColor' : 'none'} />
      <span>{label}</span>
      <span className="fx-tabdot"></span>
    </button>
  );
}

function IDTabBar({ tab, onTab, onFab }) {
  return (
    <div className="tabbar">
      <IDTab icon="home"  label="Beranda" fillable active={tab === 'home'}  onClick={() => onTab('home')} />
      <IDTab icon="card"  label="Kartu"            active={tab === 'cards'} onClick={() => onTab('cards')} />
      <div className="tab-fab">
        <button className="fab" onClick={onFab} aria-label="Bayar">
          <Icon name="scan" size={24} color="#fff" />
        </button>
      </div>
      <IDTab icon="grow"  label="Tumbuh"           active={tab === 'grow'}  onClick={() => onTab('grow')} />
      <IDTab icon="give"  label="Sedekah" fillable active={tab === 'give'}  onClick={() => onTab('give')} />
    </div>
  );
}

const ID_LIGHT_TOP = { home: true, prayer: true, scan: true };
function idStatusDark(route) { return !!ID_LIGHT_TOP[route]; }

function AppID() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS_ID);
  const [booted, setBooted] = React.useState(() => localStorage.getItem('crescent_id_booted') === '1');
  const [tab, setTab] = React.useState(() => localStorage.getItem('crescent_id_tab') || 'home');
  const [stack, setStack] = React.useState([]);
  const [statusOverride, setStatusOverride] = React.useState(null);
  const [payOpen, setPayOpen] = React.useState(false);
  const dirRef = React.useRef('tab');
  const rootRef = React.useRef(null);

  React.useEffect(() => { localStorage.setItem('crescent_id_tab', tab); }, [tab]);

  const top = stack[stack.length - 1];
  const route = top ? top.name : tab;

  React.useEffect(() => { setStatusOverride(null); }, [route, stack.length]);

  const nav = React.useMemo(() => ({
    push: (name, params) => { dirRef.current = 'push'; setStack(s => [...s, { name, params: params || {} }]); },
    pop:  () => { dirRef.current = 'pop'; setStack(s => s.slice(0, -1)); },
    go:   (tb) => { dirRef.current = 'tab'; setStack([]); setTab(tb); },
    status: (b) => setStatusOverride(b),
    signOut: () => { localStorage.removeItem('crescent_id_booted'); setStack([]); setBooted(false); },
  }), []);

  const finishOnboarding = () => {
    localStorage.setItem('crescent_id_booted', '1');
    setBooted(true);
    setStatusOverride(null);
  };

  const fxOn   = t.fx !== 'Off';
  const fxFull = t.fx === 'Full';
  window.__FX = {
    on: fxOn, full: fxFull, amp: fxFull ? 1 : 0.55,
    dur: 100 / (t.fxSpeed || 100),
    glow: !!t.fxGlow, dust: !!t.fxDust, tilt: !!t.fxTilt,
    count: !!t.fxCount, ripple: !!t.fxRipple, patanim: !!t.fxPattern,
  };

  React.useEffect(() => {
    document.body.dataset.fx = fxOn ? t.fx.toLowerCase() : 'off';
  }, [t.fx, fxOn]);

  // ripple engine
  React.useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const onDown = (e) => {
      const fx = window.__FX || {};
      if (!fx.on || !fx.ripple) return;
      const tgt = e.target.closest('button, .row');
      if (!tgt || !el.contains(tgt)) return;
      const r = tgt.getBoundingClientRect();
      const sc = (r.width / tgt.offsetWidth) || 1;
      const d = Math.max(tgt.offsetWidth, tgt.offsetHeight) * 2.2;
      const s = document.createElement('span');
      const light = tgt.classList.contains('btn-primary') || tgt.classList.contains('btn-gold')
        || tgt.classList.contains('fab') || !!tgt.closest('.hero');
      s.className = 'fx-ripple' + (light ? ' fx-ripple-light' : '');
      s.style.left = ((e.clientX - r.left) / sc - d / 2) + 'px';
      s.style.top  = ((e.clientY - r.top)  / sc - d / 2) + 'px';
      s.style.width = s.style.height = d + 'px';
      tgt.appendChild(s);
      s.addEventListener('animationend', () => s.remove());
    };
    el.addEventListener('pointerdown', onDown);
    return () => el.removeEventListener('pointerdown', onDown);
  }, []);

  function renderRoute(name, params) {
    switch (name) {
      case 'transfer':     return <TransferScreen nav={nav} />;
      case 'request':      return <RequestScreen nav={nav} />;
      case 'transactions': return <TransactionsScreen nav={nav} />;
      case 'txn':          return <TxnDetailScreen nav={nav} params={params} />;
      case 'insights':     return <InsightsScreen nav={nav} />;
      case 'halal':        return <HalalScreen nav={nav} />;
      case 'donate':       return <DonateScreen nav={nav} params={params} />;
      case 'zakat-calc':   return <ZakatCalcScreen nav={nav} />;
      case 'zakat-pay':    return <ZakatPayScreen nav={nav} />;
      case 'prayer':       return <PrayerScreen nav={nav} />;
      case 'profile':      return <ProfileScreen nav={nav} />;
      case 'notifications':return <NotificationsScreen nav={nav} />;
      case 'pot':          return <PotScreen nav={nav} params={params} />;
      case 'scan':         return <ScanScreen nav={nav} />;
      case 'all-causes':   return <AllCausesScreen nav={nav} />;
      case 'newpot':       return <NewPotScreen nav={nav} />;
      case 'addcard':      return <AddCardScreen nav={nav} />;
      case 'report':       return <ReportCardScreen nav={nav} />;
      case 'withdraw':     return <WithdrawScreen nav={nav} />;
      case 'topup-savings':return <TopupSavingsScreen nav={nav} />;
      case 'invest-new':   return <InvestNewScreen nav={nav} />;
      default:             return <Placeholder nav={nav} title="Segera hadir" />;
    }
  }

  function renderTab() {
    switch (tab) {
      case 'home':  return <HomeScreen nav={nav} />;
      case 'cards': return <CardsScreen nav={nav} />;
      case 'grow':  return <GrowScreen nav={nav} />;
      case 'give':  return <GiveScreen nav={nav} />;
      default:      return <HomeScreen nav={nav} />;
    }
  }

  const statusDark = booted
    ? (statusOverride != null ? statusOverride : idStatusDark(route))
    : statusOverride;

  const appVars = {
    ...fancyAccentVarsID(t.accent),
    '--fxd': (100 / (t.fxSpeed || 100)).toFixed(3),
    '--fxamp': fxFull ? 1 : 0.55,
  };
  const appCls  = 'app' + (t.pattern ? '' : ' no-pattern') + (t.serifBalance ? '' : ' no-serif');
  const rootCls = (fxOn ? 'fx-on' : '')
    + (fxOn && !t.fxGlow   ? ' fxno-glow'   : '')
    + (fxOn && !t.fxPattern ? ' fxno-patanim' : '');

  return (
    <div ref={rootRef} className={rootCls} data-fx={t.fx.toLowerCase()} data-theme={t.dark ? 'dark' : 'light'} style={appVars}>
      <IDPhone statusDark={statusDark}>
        <div className={appCls} style={{ zoom: t.fontSize / 100 }}>
          {!booted
            ? <Onboarding onDone={finishOnboarding} setStatus={setStatusOverride} key="ob" />
            : <>
                <div className={'screen' + (fxOn ? ' fx-nav-' + dirRef.current : '')} key={route + (top ? top.k : '')}>
                  {top ? renderRoute(top.name, top.params) : renderTab()}
                </div>
                {stack.length === 0 && <IDTabBar tab={tab} onTab={tb => nav.go(tb)} onFab={() => setPayOpen(true)} />}
              </>
          }

          {payOpen && (
            <Sheet title="Bayar &amp; Transfer" onClose={() => setPayOpen(false)}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, paddingBottom: 8 }}>
                {[
                  ['scan',    'Scan QR',       'scan'],
                  ['send',    'Kirim Uang',    'transfer'],
                  ['request', 'Minta Uang',    'request'],
                  ['bill',    'Bayar Tagihan', 'scan'],
                  ['zakat',   'Bayar Zakat',   'zakat-pay'],
                  ['give',    'Donasi',        'give'],
                ].map(([ic, label, target]) => (
                  <button key={label} onClick={() => { setPayOpen(false); if (target === 'give') nav.go('give'); else nav.push(target); }}
                    style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start', padding: 16, borderRadius: 18, background: 'var(--surface-2)', border: '1px solid var(--line)', cursor: 'pointer', fontFamily: 'inherit' }}>
                    <span style={{ width: 44, height: 44, borderRadius: 13, background: 'var(--teal-100)', color: 'var(--teal-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon name={ic} size={22} />
                    </span>
                    <span style={{ fontWeight: 700, fontSize: 14.5 }}>{label}</span>
                  </button>
                ))}
              </div>
            </Sheet>
          )}
        </div>
      </IDPhone>

      <TweaksPanel>
        <TweakSection label="Tema" />
        <TweakToggle label="Mode gelap" value={t.dark} onChange={v => setTweak('dark', v)} />
        <TweakColor label="Warna aksen" value={FANCY_ACCENTS_ID[t.accent].c600}
          options={Object.keys(FANCY_ACCENTS_ID).map(k => FANCY_ACCENTS_ID[k].c600)}
          onChange={hex => { const k = Object.keys(FANCY_ACCENTS_ID).find(n => FANCY_ACCENTS_ID[n].c600 === hex); setTweak('accent', k); }} />
        <TweakToggle label="Pola geometri" value={t.pattern} onChange={v => setTweak('pattern', v)} />

        <TweakSection label="Animasi" />
        <TweakRadio label="Level" value={t.fx} options={['Off', 'Subtle', 'Full']} onChange={v => setTweak('fx', v)} />
        <TweakSlider label="Kecepatan" value={t.fxSpeed} min={60} max={150} step={10} unit="%" onChange={v => setTweak('fxSpeed', v)} />

        <TweakSection label="Efek" />
        <TweakToggle label="Cahaya & kilap" value={t.fxGlow}    onChange={v => setTweak('fxGlow', v)} />
        <TweakToggle label="Debu emas"       value={t.fxDust}    onChange={v => setTweak('fxDust', v)} />
        <TweakToggle label="Tilt kartu 3D"   value={t.fxTilt}    onChange={v => setTweak('fxTilt', v)} />
        <TweakToggle label="Angka hitung"     value={t.fxCount}   onChange={v => setTweak('fxCount', v)} />
        <TweakToggle label="Efek sentuhan"    value={t.fxRipple}  onChange={v => setTweak('fxRipple', v)} />
        <TweakToggle label="Animasi pola"     value={t.fxPattern} onChange={v => setTweak('fxPattern', v)} />

        <TweakSection label="Tipografi" />
        <TweakToggle label="Saldo serif"   value={t.serifBalance} onChange={v => setTweak('serifBalance', v)} />
        <TweakSlider label="Ukuran teks"   value={t.fontSize} min={90} max={112} step={2} unit="%" onChange={v => setTweak('fontSize', v)} />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<AppID />);
