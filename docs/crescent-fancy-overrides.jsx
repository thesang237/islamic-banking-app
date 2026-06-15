// crescent-fancy-overrides.jsx — fancy drop-in replacements for shared components.
// Loads AFTER the base screens; every other file resolves these via window at
// render time, so reassigning window.* upgrades the whole app.

const __BaseMoney = Money;       // from crescent-ui.jsx
const __BaseBankCard = BankCard; // from crescent-cards.jsx

// ---- Money: balances count up to their value ----
function FancyMoney(props) {
  const v = useCountUp(props.value, { dur: 800 });
  return <__BaseMoney {...props} value={v} />;
}

// ---- Spark: line draws itself, area fades in, end dot pops ----
function FancySpark({ data, color = 'var(--teal-500)', h = 56, w = 320, fill = true }) {
  const min = Math.min(...data), max = Math.max(...data);
  const rng = max - min || 1;
  const pts = data.map((d, i) => [(i / (data.length - 1)) * w, h - 6 - ((d - min) / rng) * (h - 12)]);
  const line = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  const area = line + ` L${w} ${h} L0 ${h} Z`;
  const gid = React.useMemo(() => 'sg' + Math.random().toString(36).slice(2, 7), []);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height={h} preserveAspectRatio="none">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.28" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {fill && <path className="fx-spark-fill" d={area} fill={`url(#${gid})`} />}
      <path className="fx-draw" d={line} pathLength="1" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle className="fx-spark-dot" cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r="3.5" fill={color} />
    </svg>
  );
}

// ---- Pattern: oversized tile that drifts seamlessly (one tile per loop) ----
function FancyPattern({ color = '#FFFFFF', opacity = 0.07, scale = 64, strokeWidth = 1 }) {
  const id = React.useMemo(() => 'pat' + Math.random().toString(36).slice(2, 8), []);
  return (
    <svg className="geo-pattern fx-pat" aria-hidden="true"
      style={{
        position: 'absolute', left: -scale, top: -scale,
        width: `calc(100% + ${scale * 2}px)`, height: `calc(100% + ${scale * 2}px)`,
        opacity, '--tile': scale + 'px',
      }}>
      <defs>
        <pattern id={id} width={scale} height={scale} patternUnits="userSpaceOnUse">
          <g fill="none" stroke={color} strokeWidth={strokeWidth}>
            <rect x={scale * 0.18} y={scale * 0.18} width={scale * 0.64} height={scale * 0.64}
              transform={`rotate(0 ${scale * 0.5} ${scale * 0.5})`} />
            <rect x={scale * 0.18} y={scale * 0.18} width={scale * 0.64} height={scale * 0.64}
              transform={`rotate(45 ${scale * 0.5} ${scale * 0.5})`} />
            <circle cx={scale * 0.5} cy={scale * 0.5} r={scale * 0.07} />
            <path d={`M0 ${scale * 0.5} L${scale * 0.18} ${scale * 0.5} M${scale * 0.5} 0 L${scale * 0.5} ${scale * 0.18} M${scale} ${scale * 0.5} L${scale * 0.82} ${scale * 0.5} M${scale * 0.5} ${scale} L${scale * 0.5} ${scale * 0.82}`} />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

// ---- Sheet: springy entrance + drag the grip to dismiss ----
function FancySheet({ children, onClose, title }) {
  const fx = window.__FX || {};
  const sheetRef = React.useRef(null);
  const down = (e) => {
    if (!fx.on) return;
    const el = sheetRef.current;
    if (!el) return;
    e.preventDefault();
    const sc = (el.getBoundingClientRect().width / el.offsetWidth) || 1; // phone is scaled to fit
    const y0 = e.clientY;
    let dy = 0;
    el.style.transition = 'none';
    const mv = (ev) => {
      dy = Math.max(0, (ev.clientY - y0) / sc);
      el.style.transform = 'translateY(' + dy + 'px)';
    };
    const up = () => {
      window.removeEventListener('pointermove', mv);
      window.removeEventListener('pointerup', up);
      if (dy > 110) {
        el.style.transition = 'transform .22s ease-in';
        el.style.transform = 'translateY(120%)';
        setTimeout(onClose, 180);
      } else {
        el.style.transition = 'transform .4s cubic-bezier(.26,1.25,.4,1)';
        el.style.transform = '';
      }
    };
    window.addEventListener('pointermove', mv);
    window.addEventListener('pointerup', up);
  };
  return (
    <div className="sheet-scrim" onClick={onClose}>
      <div ref={sheetRef} className="sheet" onClick={(e) => e.stopPropagation()}>
        <div onPointerDown={down} style={{ touchAction: 'none', cursor: 'grab', margin: '-10px -20px 0', padding: '12px 20px 2px' }}>
          <div className="sheet-grip" style={{ margin: '0 auto' }}></div>
          {title && <div style={{ fontWeight: 700, fontSize: 19, margin: '8px 2px 12px' }}>{title}</div>}
        </div>
        {children}
      </div>
    </div>
  );
}

// ---- Success: gold burst, check draws itself, amount counts up ----
function FancySuccess({ title, sub, amount, onDone, doneLabel = 'Done' }) {
  const shown = useCountUp(amount != null ? amount : 0, { dur: 1100 });
  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 90, background: 'var(--hero-grad)',
      color: '#fff', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', padding: 32, textAlign: 'center', overflow: 'hidden',
    }}>
      <Pattern color="#fff" opacity={0.08} scale={70} />
      <GoldDust burst count={30} />
      <div className="fx-pop-in" style={{
        width: 92, height: 92, borderRadius: 99, background: 'rgba(255,255,255,0.16)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative',
      }}>
        <div style={{ width: 64, height: 64, borderRadius: 99, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="var(--teal-600)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path className="fx-check-draw" d="M4 12.5 9.5 18 20 6" pathLength="1" />
          </svg>
        </div>
      </div>
      {amount != null && (
        <div className="serif tnum fx-stag fx-shimmer-text" style={{ '--i': 1, fontSize: 52, fontWeight: 600, marginTop: 26, position: 'relative', lineHeight: 1.1, whiteSpace: 'nowrap' }}>
          RM {fmt(shown)}
        </div>
      )}
      <div className="fx-stag" style={{ '--i': 2, fontSize: 22, fontWeight: 700, marginTop: amount != null ? 6 : 26, position: 'relative' }}>{title}</div>
      {sub && <div className="fx-stag" style={{ '--i': 3, opacity: 0.7, marginTop: 8, fontSize: 15, maxWidth: 260, position: 'relative' }}>{sub}</div>}
      <button className="btn btn-gold fx-stag" style={{ '--i': 4, marginTop: 38, minWidth: 200, position: 'relative' }} onClick={onDone}>{doneLabel}</button>
    </div>
  );
}

// ---- BankCard: 3D tilt + glare + slow gold sweep ----
function FancyBankCard(props) {
  const fx = window.__FX || {};
  if (!fx.on) return <__BaseBankCard {...props} />;
  return (
    <TiltBox max={7} radius={22}>
      <__BaseBankCard {...props} />
      <div className="fx-sheen-layer"></div>
    </TiltBox>
  );
}

Object.assign(window, {
  Money: FancyMoney,
  Spark: FancySpark,
  Pattern: FancyPattern,
  Sheet: FancySheet,
  Success: FancySuccess,
  BankCard: FancyBankCard,
});
