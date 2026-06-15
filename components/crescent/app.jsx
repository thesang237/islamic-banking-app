'use client';

import React from 'react';
import { Icon } from './icons';
import { IOSStatusBar } from './ios-frame';
import { HomeScreen } from './home';
import { CardsScreen } from './cards';
import { GrowScreen, HalalScreen } from './grow';
import { GiveScreen, ZakatCalcScreen, DonateScreen } from './give';
import { TransferScreen, RequestScreen } from './transfer';
import { TransactionsScreen, TxnDetailScreen, InsightsScreen } from './transactions';
import { PrayerScreen, ProfileScreen, NotificationsScreen, ZakatPayScreen, PotScreen, Placeholder } from './misc';
import { Onboarding } from './onboarding';
import { useTweaks, TweaksPanel, TweakSection, TweakToggle, TweakColor, TweakSlider } from './tweaks-panel';

// ── Accent palette ───────────────────────────────────────────────────────────
const ACCENTS = {
  Emerald: { c700: '#0E5A4F', c600: '#11725F', c500: '#178E78', c400: '#2BB89D', c100: '#D7F3EC', grad: 'linear-gradient(150deg,#0E5A4F,#0A463E 48%,#06302B)' },
  Sapphire: { c700: '#143F7A', c600: '#1E5BAE', c500: '#2D77D6', c400: '#5FA3F0', c100: '#DBEAFB', grad: 'linear-gradient(150deg,#1E5BAE,#143F7A 48%,#0C2750)' },
  Royal: { c700: '#4A2E78', c600: '#5E3C97', c500: '#7A53C2', c400: '#A485E0', c100: '#ECE3FA', grad: 'linear-gradient(150deg,#5E3C97,#3F2A6B 48%,#281846)' },
  Amber: { c700: '#8A5A12', c600: '#B07A1E', c500: '#D29A2E', c400: '#E8BE5E', c100: '#FBEFD3', grad: 'linear-gradient(150deg,#7A4F12,#5C3A0E 48%,#3A2408)' },
};
const TWEAK_DEFAULTS = { dark: false, accent: 'Emerald', serifBalance: true, pattern: true, fontSize: 100 };

function accentVars(name) {
  const a = ACCENTS[name] || ACCENTS.Emerald;
  return {
    '--teal-700': a.c700,
    '--teal-600': a.c600,
    '--teal-500': a.c500,
    '--teal-400': a.c400,
    '--teal-100': a.c100,
    '--hero-grad': a.grad,
  };
}

// ── Phone frame ──────────────────────────────────────────────────────────────
function Phone({ children, statusColor }) {
  return (
    <div style={{
      width: 402, height: 874, borderRadius: 52, overflow: 'hidden',
      position: 'relative', background: '#000', flexShrink: 0,
    }}>
      {/* Dynamic island */}
      <div style={{ position: 'absolute', top: 14, left: '50%', transform: 'translateX(-50%)', width: 126, height: 36, background: '#000', borderRadius: 18, zIndex: 100 }} />
      {/* Bezel */}
      <div style={{ position: 'absolute', inset: 5, borderRadius: 47, overflow: 'hidden', background: 'var(--bg)' }}>
        {/* Content fills full bezel */}
        <div style={{ position: 'absolute', inset: 0 }}>
          {children}
        </div>
        {/* Status bar overlay */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 50, pointerEvents: 'none' }}>
          <IOSStatusBar dark={statusColor === 'dark'} />
        </div>
        {/* Home indicator overlay */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 34, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 8, zIndex: 50, pointerEvents: 'none' }}>
          <div style={{ width: 134, height: 5, borderRadius: 99, background: 'rgba(0,0,0,0.2)' }} />
        </div>
      </div>
    </div>
  );
}

// ── Tab bar ──────────────────────────────────────────────────────────────────
function TabBar({ tab, onTab, onScan }) {
  const items = [
    { id: 'home', icon: 'home', label: 'Home' },
    { id: 'cards', icon: 'card', label: 'Cards' },
    { id: 'scan', icon: 'scan', label: '', fab: true },
    { id: 'grow', icon: 'grow', label: 'Grow' },
    { id: 'give', icon: 'give', label: 'Give' },
  ];
  return (
    <div className="tabbar">
      {items.map((item) => {
        if (item.fab) {
          return (
            <button key="fab" className="fab" onClick={onScan} aria-label="Scan">
              <Icon name="scan" size={24} />
            </button>
          );
        }
        const active = tab === item.id;
        return (
          <button key={item.id} className={active ? 'tab active' : 'tab'}
            onClick={() => onTab(item.id)} aria-current={active ? 'page' : undefined}>
            <Icon name={item.icon} size={24} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ── Main App ─────────────────────────────────────────────────────────────────
export default function CrescentApp() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [booted, setBooted] = React.useState(false);
  const [tab, setTab] = React.useState('home');
  const [stack, setStack] = React.useState([]);
  const [statusOverride, setStatusOverride] = React.useState(null);
  const [payOpen, setPayOpen] = React.useState(false);

  React.useEffect(() => {
    try {
      setBooted(!!localStorage.getItem('crescent_booted'));
    } catch (_) {}
  }, []);

  const push = React.useCallback((route, params = {}) => {
    setStack((s) => [...s, { route, params }]);
  }, []);
  const pop = React.useCallback(() => {
    setStack((s) => s.slice(0, -1));
  }, []);
  const go = React.useCallback((newTab) => {
    setTab(newTab);
    setStack([]);
  }, []);
  const status = React.useCallback((v) => setStatusOverride(v), []);
  const signOut = React.useCallback(() => {
    try { localStorage.removeItem('crescent_booted'); } catch (_) {}
    setBooted(false);
    setStack([]);
    setTab('home');
  }, []);

  const nav = React.useMemo(() => ({ push, pop, go, status, signOut }), [push, pop, go, status, signOut]);

  const renderRoute = (route, params) => {
    switch (route) {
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
      default: return <Placeholder nav={nav} title={route} />;
    }
  };

  const renderTab = (id) => {
    switch (id) {
      case 'home': return <HomeScreen nav={nav} t={t} />;
      case 'cards': return <CardsScreen nav={nav} />;
      case 'grow': return <GrowScreen nav={nav} />;
      case 'give': return <GiveScreen nav={nav} />;
      default: return null;
    }
  };

  const top = stack[stack.length - 1];
  const statusLight = statusOverride === true || (!statusOverride && ['home', 'cards', 'grow'].includes(tab) && !top);

  // CSS variables for accent + font size
  const styleVars = { ...accentVars(t.accent), fontSize: (t.fontSize / 100) + 'rem' };

  const appClass = ['app', !t.pattern && 'no-pattern', !t.serifBalance && 'no-serif'].filter(Boolean).join(' ');

  if (!booted) {
    const handleDone = () => {
      try { localStorage.setItem('crescent_booted', '1'); } catch (_) {}
      setBooted(true);
    };
    return (
      <>
        <div data-theme={t.dark ? 'dark' : 'light'} style={styleVars} className={appClass}>
          <Phone statusColor={statusLight ? 'light' : 'dark'}>
            <Onboarding onDone={handleDone} setStatus={status} />
          </Phone>
        </div>
        <TweaksPanel title="Tweaks">
          <TweakSection label="Theme" />
          <TweakToggle label="Dark mode" value={t.dark} onChange={(v) => setTweak('dark', v)} />
          <TweakColor
            label="Accent"
            value={ACCENTS[t.accent].c600}
            options={Object.keys(ACCENTS).map((k) => ACCENTS[k].c600)}
            onChange={(hex) => {
              const k = Object.keys(ACCENTS).find((n) => ACCENTS[n].c600 === hex);
              if (k) setTweak('accent', k);
            }}
          />
        </TweaksPanel>
      </>
    );
  }

  return (
    <>
      <div data-theme={t.dark ? 'dark' : 'light'} style={styleVars} className={appClass}>
        <Phone statusColor={statusLight ? 'light' : 'dark'}>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column' }}>
            <div className="screen" style={{ position: 'relative' }}>
              {/* Tab contents */}
              {!top && renderTab(tab)}
              {/* Pushed route */}
              {top && (
                <div key={top.route + '-' + stack.length} style={{ position: 'absolute', inset: 0, background: 'var(--bg)', overflow: 'hidden auto', zIndex: 10 }}>
                  {renderRoute(top.route, top.params)}
                </div>
              )}
            </div>
            {!top && <TabBar tab={tab} onTab={setTab} onScan={() => push('scan')} />}
          </div>
        </Phone>
      </div>
      <TweaksPanel title="Tweaks">
        <TweakSection label="Theme" />
        <TweakToggle label="Dark mode" value={t.dark} onChange={(v) => setTweak('dark', v)} />
        <TweakColor
          label="Accent"
          value={ACCENTS[t.accent].c600}
          options={Object.keys(ACCENTS).map((k) => ACCENTS[k].c600)}
          onChange={(hex) => {
            const k = Object.keys(ACCENTS).find((n) => ACCENTS[n].c600 === hex);
            if (k) setTweak('accent', k);
          }}
        />
        <TweakToggle label="Geometric pattern" value={t.pattern} onChange={(v) => setTweak('pattern', v)} />
        <TweakSection label="Typography" />
        <TweakToggle label="Serif balances" value={t.serifBalance} onChange={(v) => setTweak('serifBalance', v)} />
        <TweakSlider label="Text size" value={t.fontSize} min={90} max={112} step={2} unit="%" onChange={(v) => setTweak('fontSize', v)} />
      </TweaksPanel>
    </>
  );
}
