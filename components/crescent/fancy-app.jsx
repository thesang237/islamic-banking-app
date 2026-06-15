'use client';

import React from 'react';
import { Icon, Pattern } from './icons';
import { IOSStatusBar } from './ios-frame';
import { CardsScreen } from './cards';
import { GrowScreen, HalalScreen } from './grow';
import { GiveScreen, ZakatCalcScreen, DonateScreen } from './give';
import { TransferScreen, RequestScreen } from './transfer';
import { TransactionsScreen, TxnDetailScreen, InsightsScreen } from './transactions';
import { PrayerScreen, ProfileScreen, NotificationsScreen, ZakatPayScreen, PotScreen, Placeholder } from './misc';
import { Onboarding } from './onboarding';
import { useTweaks, TweaksPanel, TweakSection, TweakToggle, TweakColor, TweakSlider, TweakRadio } from './tweaks-panel';
import { FancyHomeScreen } from './fancy-home';
import { GoldDust, TiltBox } from './fancy-fx';
import {
  PersonalDetailsScreen, SecurityScreen, ChangePinScreen, PrivacyScreen,
  ShariaScreen, LanguageScreen, SupportScreen, SupportChatScreen,
  CardLimitsScreen, ApplePayScreen, QiblaScreen, ReceiptScreen,
  PotAddScreen, PotWithdrawScreen,
} from './extend';
import {
  ScanScreen, NewPotScreen, AddCardScreen, ReportCardScreen,
  WithdrawScreen, TopupSavingsScreen, InvestNewScreen, AllCausesScreen,
} from './flows';

// ── Accent palette (14 accents) ──────────────────────────────────────────────
const FANCY_ACCENTS = {
  Emerald:    { c700: '#0E5A4F', c600: '#11725F', c500: '#178E78', c400: '#2BB89D', c100: '#D7F3EC', grad: 'linear-gradient(150deg,#0E5A4F,#0A463E 48%,#06302B)' },
  Sapphire:   { c700: '#143F7A', c600: '#1E5BAE', c500: '#2D77D6', c400: '#5FA3F0', c100: '#DBEAFB', grad: 'linear-gradient(150deg,#1E5BAE,#143F7A 48%,#0C2750)' },
  Royal:      { c700: '#4A2E78', c600: '#5E3C97', c500: '#7A53C2', c400: '#A485E0', c100: '#ECE3FA', grad: 'linear-gradient(150deg,#5E3C97,#3F2A6B 48%,#281846)' },
  Amber:      { c700: '#8A5A12', c600: '#B07A1E', c500: '#D29A2E', c400: '#E8BE5E', c100: '#FBEFD3', grad: 'linear-gradient(150deg,#7A4F12,#5C3A0E 48%,#3A2408)' },
  Ruby:       { c700: '#8B1C2C', c600: '#B0253B', c500: '#D43C55', c400: '#F07086', c100: '#FDDDE3', grad: 'linear-gradient(150deg,#8B1C2C,#6B1422 48%,#3F0A13)' },
  Coral:      { c700: '#8B3214', c600: '#B8471E', c500: '#D9642E', c400: '#F08E68', c100: '#FDE5D9', grad: 'linear-gradient(150deg,#8B3214,#6B2610 48%,#3F150A)' },
  Burgundy:   { c700: '#5C1A3A', c600: '#7D2550', c500: '#A83570', c400: '#CC6A9A', c100: '#F8DDE9', grad: 'linear-gradient(150deg,#5C1A3A,#3E102A 48%,#220818)' },
  Indigo:     { c700: '#1E2E78', c600: '#2A3FA8', c500: '#3D58D4', c400: '#7088F0', c100: '#DEE3FB', grad: 'linear-gradient(150deg,#2A3FA8,#1E2E78 48%,#101843)' },
  Midnight:   { c700: '#0D2040', c600: '#152E5A', c500: '#1E4080', c400: '#4470B8', c100: '#D4E2F8', grad: 'linear-gradient(150deg,#152E5A,#0D2040 48%,#060F22)' },
  Forest:     { c700: '#1A4C1A', c600: '#256025', c500: '#317E31', c400: '#62AD62', c100: '#DFF2DF', grad: 'linear-gradient(150deg,#256025,#1A4C1A 48%,#0D270D)' },
  Olive:      { c700: '#4A5220', c600: '#606C2A', c500: '#7D8E35', c400: '#AABA5A', c100: '#EEF3D0', grad: 'linear-gradient(150deg,#4A5220,#353C16 48%,#1E210B)' },
  Slate:      { c700: '#2B3648', c600: '#3C4E66', c500: '#506688', c400: '#859DB8', c100: '#DDE6F0', grad: 'linear-gradient(150deg,#3C4E66,#2B3648 48%,#151C28)' },
  Copper:     { c700: '#6B3520', c600: '#8E4C2D', c500: '#B5673C', c400: '#D8956C', c100: '#F9E5D8', grad: 'linear-gradient(150deg,#6B3520,#4E2718 48%,#2A130D)' },
  Turquoise:  { c700: '#0F5A5E', c600: '#147478', c500: '#199296', c400: '#34C2C8', c100: '#D4F4F5', grad: 'linear-gradient(150deg,#147478,#0F5A5E 48%,#083840)' },
};

const TWEAK_DEFAULTS = {
  dark: false, accent: 'Emerald', serifBalance: true, pattern: true,
  fontSize: 100, fx: 'Full', fxSpeed: 100,
  fxGlow: true, fxDust: true, fxTilt: true, fxCount: true, fxRipple: true, fxPattern: true,
};

function accentVars(name) {
  const a = FANCY_ACCENTS[name] || FANCY_ACCENTS.Emerald;
  return {
    '--teal-700': a.c700,
    '--teal-600': a.c600,
    '--teal-500': a.c500,
    '--teal-400': a.c400,
    '--teal-100': a.c100,
    '--hero-grad': a.grad,
  };
}

// ── FancyPhone frame ─────────────────────────────────────────────────────────
function FancyPhone({ children, statusColor, dark }) {
  return (
    <div style={{
      width: 402, height: 874, borderRadius: 52, overflow: 'hidden',
      position: 'relative', background: '#000', flexShrink: 0,
      boxShadow: '0 40px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.08), inset 0 1px 0 rgba(255,255,255,0.12)',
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

// ── FancyTab ─────────────────────────────────────────────────────────────────
function FancyTab({ id, icon, label, active, onClick }) {
  return (
    <button className={active ? 'tab active' : 'tab'} onClick={onClick} aria-current={active ? 'page' : undefined}>
      <span className="fx-tabdot" />
      <Icon name={icon} size={24} />
      <span>{label}</span>
    </button>
  );
}

// ── FancyTabBar ──────────────────────────────────────────────────────────────
function FancyTabBar({ tab, onTab, onPay }) {
  const items = [
    { id: 'home', icon: 'home', label: 'Home' },
    { id: 'cards', icon: 'card', label: 'Cards' },
    null, // FAB slot
    { id: 'grow', icon: 'grow', label: 'Grow' },
    { id: 'give', icon: 'give', label: 'Give' },
  ];
  return (
    <div className="tabbar">
      {items.map((item, i) => {
        if (!item) {
          return (
            <button key="fab" className="fab" onClick={onPay} aria-label="Pay">
              <Icon name="scan" size={24} />
            </button>
          );
        }
        return (
          <FancyTab key={item.id} id={item.id} icon={item.icon} label={item.label}
            active={tab === item.id} onClick={() => onTab(item.id)} />
        );
      })}
    </div>
  );
}

// ── Pay sheet actions ─────────────────────────────────────────────────────────
function PayAction({ icon, label, color, bg, onClick }) {
  return (
    <button onClick={onClick} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 9, background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}>
      <span style={{ width: 54, height: 54, borderRadius: 18, background: bg, color, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 14px rgba(0,0,0,0.1)' }}><Icon name={icon} size={24} /></span>
      <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink)', textAlign: 'center', lineHeight: 1.3 }}>{label}</span>
    </button>
  );
}

// ── Main FancyCrescentApp ─────────────────────────────────────────────────────
export default function FancyCrescentApp() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [booted, setBooted] = React.useState(false);
  const [tab, setTabState] = React.useState('home');
  const [stack, setStack] = React.useState([]);
  const [statusOverride, setStatusOverride] = React.useState(null);
  const [payOpen, setPayOpen] = React.useState(false);
  const rootRef = React.useRef(null);
  const dirRef = React.useRef('tab');

  // FX state
  const fxOn = t.fx !== 'Off';
  const fxFull = t.fx === 'Full';
  const fxDust = fxOn && t.fxDust;
  const fxTilt = fxOn && t.fxTilt;

  // Sync body.dataset.fx for ambient aura CSS selector
  React.useEffect(() => {
    if (typeof document !== 'undefined') {
      document.body.dataset.fx = t.fx;
    }
  }, [t.fx]);

  // Persist tab
  React.useEffect(() => {
    try { localStorage.setItem('crescent_tab', tab); } catch (_) {}
  }, [tab]);

  // Boot state
  React.useEffect(() => {
    try {
      const saved = localStorage.getItem('crescent_tab');
      if (saved) setTabState(saved);
      setBooted(!!localStorage.getItem('crescent_booted'));
    } catch (_) {}
  }, []);

  // Ripple engine
  React.useEffect(() => {
    if (!fxOn || !t.fxRipple) return;
    const root = rootRef.current;
    if (!root) return;
    const handler = (e) => {
      const rect = root.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const size = 60;
      const el = document.createElement('span');
      el.className = 'fx-ripple' + (t.dark ? ' dark' : '');
      el.style.cssText = `width:${size}px;height:${size}px;left:${x - size / 2}px;top:${y - size / 2}px`;
      root.appendChild(el);
      el.addEventListener('animationend', () => el.remove(), { once: true });
    };
    root.addEventListener('pointerdown', handler);
    return () => root.removeEventListener('pointerdown', handler);
  }, [fxOn, t.fxRipple, t.dark]);

  const setTab = React.useCallback((id) => {
    dirRef.current = 'tab';
    setTabState(id);
    setStack([]);
  }, []);

  const push = React.useCallback((route, params = {}) => {
    dirRef.current = 'push';
    setStack((s) => [...s, { route, params, k: Date.now() }]);
  }, []);
  const pop = React.useCallback(() => {
    dirRef.current = 'pop';
    setStack((s) => s.slice(0, -1));
  }, []);
  const go = React.useCallback((newTab) => {
    dirRef.current = 'tab';
    setTabState(newTab);
    setStack([]);
  }, []);
  const status = React.useCallback((v) => setStatusOverride(v), []);
  const signOut = React.useCallback(() => {
    try { localStorage.removeItem('crescent_booted'); } catch (_) {}
    setBooted(false);
    setStack([]);
    setTabState('home');
  }, []);

  const nav = React.useMemo(() => ({ push, pop, go, status, signOut }), [push, pop, go, status, signOut]);

  const renderRoute = (route, params) => {
    const fxProps = { fxOn, fxFull, fxDust, fxTilt };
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
      // Flows
      case 'scan': return <ScanScreen nav={nav} />;
      case 'all-causes': return <AllCausesScreen nav={nav} />;
      case 'newpot': return <NewPotScreen nav={nav} />;
      case 'addcard': return <AddCardScreen nav={nav} />;
      case 'report': return <ReportCardScreen nav={nav} />;
      case 'withdraw': return <WithdrawScreen nav={nav} />;
      case 'topup-savings': return <TopupSavingsScreen nav={nav} />;
      case 'invest-new': return <InvestNewScreen nav={nav} />;
      // Extend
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
      default: return <Placeholder nav={nav} title={route} />;
    }
  };

  const renderTab = (id) => {
    switch (id) {
      case 'home': return <FancyHomeScreen nav={nav} t={t} fxOn={fxOn} fxFull={fxFull} fxDust={fxDust} fxTilt={fxTilt} fxCount={fxOn && t.fxCount} />;
      case 'cards': return <CardsScreen nav={nav} />;
      case 'grow': return <GrowScreen nav={nav} />;
      case 'give': return <GiveScreen nav={nav} />;
      default: return null;
    }
  };

  const top = stack[stack.length - 1];
  const statusDark = ['home', 'prayer', 'scan', 'qibla'].includes(top ? top.route : tab);
  const statusColor = statusOverride != null ? (statusOverride ? 'light' : 'dark') : (statusDark ? 'dark' : 'light');

  const styleVars = {
    ...accentVars(t.accent),
    fontSize: (t.fontSize / 100) + 'rem',
    '--fx-speed': (t.fxSpeed / 100),
  };

  const appClass = [
    'app',
    fxOn && 'fx-on',
    fxFull && 'fx-full',
    !t.pattern && 'no-pattern',
    !t.serifBalance && 'no-serif',
    fxOn && t.fxGlow && 'fx-glow',
    fxOn && t.fxPattern && 'fx-pattern',
  ].filter(Boolean).join(' ');

  if (!booted) {
    const handleDone = () => {
      try { localStorage.setItem('crescent_booted', '1'); } catch (_) {}
      setBooted(true);
    };
    return (
      <>
        <div data-theme={t.dark ? 'dark' : 'light'} style={styleVars} className={appClass}>
          <FancyPhone statusColor={statusColor} dark={t.dark}>
            <Onboarding onDone={handleDone} setStatus={status} />
          </FancyPhone>
        </div>
        <TweaksPanel title="Fancy Tweaks">
          <TweakSection label="Theme" />
          <TweakToggle label="Dark mode" value={t.dark} onChange={(v) => setTweak('dark', v)} />
          <TweakColor label="Accent" value={FANCY_ACCENTS[t.accent].c600}
            options={Object.keys(FANCY_ACCENTS).map((k) => FANCY_ACCENTS[k].c600)}
            onChange={(hex) => { const k = Object.keys(FANCY_ACCENTS).find((n) => FANCY_ACCENTS[n].c600 === hex); if (k) setTweak('accent', k); }} />
        </TweaksPanel>
      </>
    );
  }

  return (
    <>
      <div
        ref={rootRef}
        data-theme={t.dark ? 'dark' : 'light'}
        style={{ ...styleVars, position: 'relative' }}
        className={appClass}
      >
        <FancyPhone statusColor={statusColor} dark={t.dark}>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column' }}>
            <div className="screen" style={{ position: 'relative' }}>
              {/* Tab contents */}
              {!top && (
                <div key={'tab-' + tab} className={fxOn ? 'fx-nav-' + dirRef.current : ''}>
                  {renderTab(tab)}
                </div>
              )}
              {/* Pushed routes */}
              {top && (
                <div
                  key={top.route + '-' + top.k}
                  className={fxOn ? 'fx-nav-' + dirRef.current : ''}
                  style={{ position: 'absolute', inset: 0, background: 'var(--bg)', overflow: 'hidden auto', zIndex: 10 }}
                >
                  {renderRoute(top.route, top.params)}
                </div>
              )}
            </div>
            {!top && (
              <FancyTabBar tab={tab} onTab={setTab} onPay={() => setPayOpen(true)} />
            )}
          </div>
        </FancyPhone>

        {/* Pay / action sheet */}
        {payOpen && (
          <div style={{ position: 'absolute', inset: 0, zIndex: 200 }} onClick={() => setPayOpen(false)}>
            <div onClick={(e) => e.stopPropagation()}
              style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'var(--surface)', borderRadius: '24px 24px 0 0', padding: '20px 20px calc(28px + env(safe-area-inset-bottom))', boxShadow: '0 -8px 40px rgba(0,0,0,0.25)', border: '1px solid var(--line)' }}>
              <div style={{ width: 40, height: 4, borderRadius: 99, background: 'var(--line-2)', margin: '0 auto 18px' }} />
              <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 18 }}>Pay &amp; transfer</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
                <PayAction icon="scan" label="Scan QR" color="var(--teal-600)" bg="var(--teal-100)" onClick={() => { setPayOpen(false); push('scan'); }} />
                <PayAction icon="send" label="Send money" color="var(--teal-600)" bg="var(--teal-100)" onClick={() => { setPayOpen(false); push('transfer'); }} />
                <PayAction icon="qr" label="Request" color="var(--teal-600)" bg="var(--teal-100)" onClick={() => { setPayOpen(false); push('request'); }} />
                <PayAction icon="card" label="Pay bills" color="#3E8FC4" bg="rgba(62,143,196,0.14)" onClick={() => { setPayOpen(false); }} />
                <PayAction icon="mosque" label="Pay zakat" color="var(--gold-700)" bg="rgba(214,180,90,0.16)" onClick={() => { setPayOpen(false); push('zakat-pay'); }} />
                <PayAction icon="give" label="Donate" color="#C75C5C" bg="rgba(199,92,92,0.14)" onClick={() => { setPayOpen(false); push('donate', {}); }} />
              </div>
            </div>
          </div>
        )}
      </div>

      <TweaksPanel title="Fancy Tweaks">
        <TweakSection label="Theme" />
        <TweakToggle label="Dark mode" value={t.dark} onChange={(v) => setTweak('dark', v)} />
        <TweakColor label="Accent" value={FANCY_ACCENTS[t.accent].c600}
          options={Object.keys(FANCY_ACCENTS).map((k) => FANCY_ACCENTS[k].c600)}
          onChange={(hex) => { const k = Object.keys(FANCY_ACCENTS).find((n) => FANCY_ACCENTS[n].c600 === hex); if (k) setTweak('accent', k); }} />
        <TweakToggle label="Geometric pattern" value={t.pattern} onChange={(v) => setTweak('pattern', v)} />
        <TweakSection label="Typography" />
        <TweakToggle label="Serif balances" value={t.serifBalance} onChange={(v) => setTweak('serifBalance', v)} />
        <TweakSlider label="Text size" value={t.fontSize} min={90} max={112} step={2} unit="%" onChange={(v) => setTweak('fontSize', v)} />
        <TweakSection label="Motion" />
        <TweakRadio label="Animations" value={t.fx} options={['Off', 'Subtle', 'Full']} onChange={(v) => setTweak('fx', v)} />
        <TweakSlider label="Speed" value={t.fxSpeed} min={40} max={160} step={10} unit="%" onChange={(v) => setTweak('fxSpeed', v)} />
        <TweakSection label="Effects" />
        <TweakToggle label="Gold glow" value={t.fxGlow} onChange={(v) => setTweak('fxGlow', v)} />
        <TweakToggle label="Particle dust" value={t.fxDust} onChange={(v) => setTweak('fxDust', v)} />
        <TweakToggle label="3D tilt" value={t.fxTilt} onChange={(v) => setTweak('fxTilt', v)} />
        <TweakToggle label="Count-up numbers" value={t.fxCount} onChange={(v) => setTweak('fxCount', v)} />
        <TweakToggle label="Ripple press" value={t.fxRipple} onChange={(v) => setTweak('fxRipple', v)} />
        <TweakToggle label="Living pattern" value={t.fxPattern} onChange={(v) => setTweak('fxPattern', v)} />
      </TweaksPanel>
    </>
  );
}
