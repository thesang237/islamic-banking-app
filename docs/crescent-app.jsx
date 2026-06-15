// crescent-app.jsx — phone frame, router, tab bar, tweaks, root

const ACCENTS = {
  Emerald: { c700: '#0E5A4F', c600: '#11725F', c500: '#178E78', c400: '#2BB89D', c100: '#D7F3EC',
    grad: 'linear-gradient(150deg,#0E5A4F,#0A463E 48%,#06302B)' },
  Sapphire: { c700: '#143F7A', c600: '#1E5BAE', c500: '#2D77D6', c400: '#5FA3F0', c100: '#DBEAFB',
    grad: 'linear-gradient(150deg,#1E5BAE,#143F7A 48%,#0C2750)' },
  Royal: { c700: '#4A2E78', c600: '#5E3C97', c500: '#7A53C2', c400: '#A485E0', c100: '#ECE3FA',
    grad: 'linear-gradient(150deg,#5E3C97,#3F2A6B 48%,#281846)' },
  Amber: { c700: '#8A5A12', c600: '#B07A1E', c500: '#D29A2E', c400: '#E8BE5E', c100: '#FBEFD3',
    grad: 'linear-gradient(150deg,#7A4F12,#5C3A0E 48%,#3A2408)' }
};

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "dark": false,
  "accent": "Emerald",
  "serifBalance": true,
  "pattern": true,
  "fontSize": 100
} /*EDITMODE-END*/;

function accentVars(name) {
  const a = ACCENTS[name] || ACCENTS.Emerald;
  return {
    '--teal-700': a.c700, '--teal-600': a.c600, '--teal-500': a.c500,
    '--teal-400': a.c400, '--teal-100': a.c100, '--hero-grad': a.grad
  };
}

// ---- Phone frame ----
function Phone({ statusDark, children }) {
  return (
    <div style={{ width: 402, height: 874, borderRadius: 52, position: 'relative',
      background: '#000', padding: 5, boxShadow: '0 50px 100px rgba(0,0,0,0.5), 0 0 0 2px #1a1a1a' }}>
      <div style={{ width: '100%', height: '100%', borderRadius: 47, overflow: 'hidden', position: 'relative', background: 'var(--bg)' }}>
        {/* dynamic island */}
        <div style={{ position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)', width: 126, height: 36, borderRadius: 24, background: '#000', zIndex: 200 }} />
        {/* status bar */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 150, pointerEvents: 'none' }}>
          <IOSStatusBar dark={statusDark} />
        </div>
        {/* content */}
        <div style={{ width: '100%', height: '100%' }}>{children}</div>
        {/* home indicator */}
        <div style={{ position: 'absolute', bottom: 8, left: 0, right: 0, zIndex: 210, display: 'flex', justifyContent: 'center', pointerEvents: 'none' }}>
          <div style={{ width: 139, height: 5, borderRadius: 99, background: statusDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.28)' }} />
        </div>
      </div>
    </div>);

}

function TabBar({ tab, onTab, onFab }) {
  const items = [
  { id: 'home', icon: 'home', label: 'Home' },
  { id: 'cards', icon: 'card', label: 'Cards' },
  { id: 'grow', icon: 'grow', label: 'Grow' },
  { id: 'give', icon: 'give', label: 'Give' }];

  return (
    <div className="tabbar">
      <button className={'tab ' + (tab === 'home' ? 'active' : '')} onClick={() => onTab('home')}>
        <Icon name="home" size={23} stroke={tab === 'home' ? 2.4 : 2} fill={tab === 'home' ? 'currentColor' : 'none'} /><span>Home</span>
      </button>
      <button className={'tab ' + (tab === 'cards' ? 'active' : '')} onClick={() => onTab('cards')}>
        <Icon name="card" size={23} stroke={tab === 'cards' ? 2.4 : 2} /><span>Cards</span>
      </button>
      <div className="tab-fab">
        <button className="fab" onClick={onFab} aria-label="Pay">
          <Icon name="scan" size={24} color="#fff" />
        </button>
      </div>
      <button className={'tab ' + (tab === 'grow' ? 'active' : '')} onClick={() => onTab('grow')}>
        <Icon name="grow" size={23} stroke={tab === 'grow' ? 2.4 : 2} /><span>Grow</span>
      </button>
      <button className={'tab ' + (tab === 'give' ? 'active' : '')} onClick={() => onTab('give')}>
        <Icon name="give" size={23} stroke={tab === 'give' ? 2.4 : 2} fill={tab === 'give' ? 'currentColor' : 'none'} /><span>Give</span>
      </button>
    </div>);

}

// status bar default per route
const LIGHT_TOP = { home: true, prayer: true }; // white status text
function isStatusDark(route) {return !!LIGHT_TOP[route];}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [booted, setBooted] = React.useState(() => localStorage.getItem('crescent_booted') === '1');
  const [tab, setTab] = React.useState(() => localStorage.getItem('crescent_tab') || 'home');
  const [stack, setStack] = React.useState([]); // [{name, params}]
  const [statusOverride, setStatusOverride] = React.useState(null);
  const [payOpen, setPayOpen] = React.useState(false);

  React.useEffect(() => {localStorage.setItem('crescent_tab', tab);}, [tab]);

  const top = stack[stack.length - 1];
  const route = top ? top.name : tab;

  // reset status override when route changes
  React.useEffect(() => {setStatusOverride(null);}, [route, stack.length]);

  const nav = React.useMemo(() => ({
    push: (name, params) => setStack((s) => [...s, { name, params: params || {} }]),
    pop: () => setStack((s) => s.slice(0, -1)),
    go: (tb) => {setStack([]);setTab(tb);},
    status: (b) => setStatusOverride(b),
    signOut: () => {localStorage.removeItem('crescent_booted');setStack([]);setBooted(false);}
  }), []);

  const finishOnboarding = () => {localStorage.setItem('crescent_booted', '1');setBooted(true);setStatusOverride(null);};

  // ---- render a pushed screen ----
  function renderRoute(name, params) {
    switch (name) {
      case 'transfer':return <TransferScreen nav={nav} />;
      case 'request':return <RequestScreen nav={nav} />;
      case 'transactions':return <TransactionsScreen nav={nav} />;
      case 'txn':return <TxnDetailScreen nav={nav} params={params} />;
      case 'insights':return <InsightsScreen nav={nav} />;
      case 'halal':return <HalalScreen nav={nav} />;
      case 'donate':return <DonateScreen nav={nav} params={params} />;
      case 'zakat-calc':return <ZakatCalcScreen nav={nav} />;
      case 'zakat-pay':return <ZakatPayScreen nav={nav} />;
      case 'prayer':return <PrayerScreen nav={nav} />;
      case 'profile':return <ProfileScreen nav={nav} />;
      case 'notifications':return <NotificationsScreen nav={nav} />;
      case 'pot':return <PotScreen nav={nav} params={params} />;
      case 'scan':return <Placeholder nav={nav} title="Scan & pay" icon="qr" note="Point your camera at any DuitNow QR to pay instantly with zero fees." />;
      case 'all-causes':return <Placeholder nav={nav} title="All causes" icon="give" note="Browse 40+ verified Sharia-compliant charities and waqf funds." />;
      case 'newpot':return <Placeholder nav={nav} title="New goal" icon="star" note="Create a savings pot — Hajj, Qurban, Umrah, emergency, and more." />;
      case 'addcard':return <Placeholder nav={nav} title="New card" icon="card" note="Order a physical or virtual Crescent card in seconds." />;
      case 'report':return <Placeholder nav={nav} title="Report card" icon="shield" note="Freeze and replace a lost or stolen card immediately." />;
      case 'withdraw':return <Placeholder nav={nav} title="Withdraw" icon="arrowUp" note="Move funds from your Mudarabah savings back to your account." />;
      case 'topup-savings':return <Placeholder nav={nav} title="Add to savings" icon="plus" note="Top up your profit-sharing Mudarabah savings." />;
      case 'invest-new':return <Placeholder nav={nav} title="Invest" icon="grow" note="Buy into any of our 100% halal-screened funds and sukuk." />;
      default:return <Placeholder nav={nav} title="Coming soon" />;
    }
  }

  function renderTab() {
    switch (tab) {
      case 'home':return <HomeScreen nav={nav} />;
      case 'cards':return <CardsScreen nav={nav} />;
      case 'grow':return <GrowScreen nav={nav} />;
      case 'give':return <GiveScreen nav={nav} />;
      default:return <HomeScreen nav={nav} />;
    }
  }

  const statusDark = booted ? statusOverride != null ? statusOverride : isStatusDark(route) : statusOverride;
  const appVars = accentVars(t.accent);
  const appCls = 'app' + (t.pattern ? '' : ' no-pattern') + (t.serifBalance ? '' : ' no-serif');

  return (
    <div data-theme={t.dark ? 'dark' : 'light'} style={appVars}>
      <Phone statusDark={statusDark}>
        <div className={appCls} style={{ zoom: t.fontSize / 100 }}>
          {!booted ?
          <Onboarding onDone={finishOnboarding} setStatus={setStatusOverride} key="ob" /> :

          <>
              <div className="screen" key={route + (top ? top.k : '')} style={{ paddingBottom: stack.length ? 0 : 0 }}>
                {top ? renderRoute(top.name, top.params) : renderTab()}
              </div>
              {stack.length === 0 && <TabBar tab={tab} onTab={(tb) => {setStack([]);setTab(tb);}} onFab={() => setPayOpen(true)} />}
            </>
          }

          {payOpen &&
          <Sheet title="Pay & transfer" onClose={() => setPayOpen(false)}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, paddingBottom: 8 }}>
                {[['scan', 'Scan QR', 'scan'], ['send', 'Send money', 'transfer'], ['request', 'Request', 'request'], ['bill', 'Pay bills', 'scan'], ['zakat', 'Pay zakat', 'zakat-pay'], ['give', 'Donate', 'give']].map(([ic, label, target]) =>
              <button key={label} onClick={() => {setPayOpen(false);if (target === 'give') nav.go('give');else nav.push(target);}}
              style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start', padding: 16, borderRadius: 18, background: 'var(--surface-2)', border: '1px solid var(--line)', cursor: 'pointer', fontFamily: 'inherit' }}>
                    <span style={{ width: 44, height: 44, borderRadius: 13, background: 'var(--teal-100)', color: 'var(--teal-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={ic} size={22} /></span>
                    <span style={{ fontWeight: 700, fontSize: 14.5 }}>{label}</span>
                  </button>
              )}
              </div>
            </Sheet>
          }
        </div>
      </Phone>

      {/* Tweaks */}
      <TweaksPanel>
        <TweakSection label="Theme" />
        <TweakToggle label="Dark mode" value={t.dark} onChange={(v) => setTweak('dark', v)} />
        <TweakColor label="Accent" value={ACCENTS[t.accent].c600}
        options={Object.keys(ACCENTS).map((k) => ACCENTS[k].c600)}
        onChange={(hex) => {const k = Object.keys(ACCENTS).find((n) => ACCENTS[n].c600 === hex);setTweak('accent', k);}} />
        <TweakToggle label="Geometric pattern" value={t.pattern} onChange={(v) => setTweak('pattern', v)} />
        <TweakSection label="Typography" />
        <TweakToggle label="Serif balances" value={t.serifBalance} onChange={(v) => setTweak('serifBalance', v)} />
        <TweakSlider label="Text size" value={t.fontSize} min={90} max={112} step={2} unit="%" onChange={(v) => setTweak('fontSize', v)} />
      </TweaksPanel>
    </div>);

}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);