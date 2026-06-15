// crescent-fancy-id-patch.jsx — patches FancySuccess for IDR currency
// Load AFTER crescent-fancy-overrides.jsx

function FancySuccessID({ title, sub, amount, onDone, doneLabel = 'Selesai' }) {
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
        <div className="serif tnum fx-stag fx-shimmer-text" style={{
          '--i': 1, fontSize: 52, fontWeight: 600, marginTop: 26,
          position: 'relative', lineHeight: 1.1, whiteSpace: 'nowrap',
        }}>
          {DATA.account.currency} {fmt(shown)}
        </div>
      )}
      <div className="fx-stag" style={{ '--i': 2, fontSize: 22, fontWeight: 700, marginTop: amount != null ? 6 : 26, position: 'relative' }}>{title}</div>
      {sub && <div className="fx-stag" style={{ '--i': 3, opacity: 0.7, marginTop: 8, fontSize: 15, maxWidth: 260, position: 'relative' }}>{sub}</div>}
      <button className="btn btn-gold fx-stag" style={{ '--i': 4, marginTop: 38, minWidth: 200, position: 'relative' }} onClick={onDone}>{doneLabel}</button>
    </div>
  );
}

Object.assign(window, { Success: FancySuccessID });
