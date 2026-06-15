// crescent-ui-id.jsx — Indonesian overrides: fmt (id-ID, 0dp), Money, Success
// Load AFTER crescent-ui.jsx and BEFORE crescent-fancy-overrides.jsx so that
// FancyMoney in overrides wraps the Indonesian Money correctly.

function fmt(n, opts = {}) {
  const { sign = false, dp = 0 } = opts;
  const v = Math.abs(n).toLocaleString('id-ID', {
    minimumFractionDigits: dp,
    maximumFractionDigits: dp,
  });
  const s = n < 0 ? '−' : (sign ? '+' : '');
  return s + v;
}

function Money({ value, currency, size = 16, weight = 700, color, dim, className = '' }) {
  const cur = currency != null ? currency : DATA.account.currency;
  return (
    <span className={'tnum ' + className} style={{ fontWeight: weight, fontSize: size, color, whiteSpace: 'nowrap' }}>
      <span style={{ fontSize: '0.66em', fontWeight: 600, opacity: dim ? 0.5 : 0.7, marginRight: 2 }}>{cur}</span>
      {fmt(value)}
    </span>
  );
}

function Success({ title, sub, amount, onDone, doneLabel = 'Selesai' }) {
  return (
    <div className="screen-anim" style={{
      position: 'absolute', inset: 0, zIndex: 90, background: 'var(--hero-grad)',
      color: '#fff', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', padding: 32, textAlign: 'center',
    }}>
      <Pattern color="#fff" opacity={0.08} scale={70} />
      <div style={{
        width: 92, height: 92, borderRadius: 99, background: 'rgba(255,255,255,0.16)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        animation: 'pop .4s cubic-bezier(.2,.9,.3,1.2)', position: 'relative',
      }}>
        <div style={{ width: 64, height: 64, borderRadius: 99, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="check" size={34} color="var(--teal-600)" stroke={3} />
        </div>
      </div>
      {amount != null && (
        <div className="serif tnum" style={{ fontSize: 52, fontWeight: 600, marginTop: 26, position: 'relative', lineHeight: 1.1, whiteSpace: 'nowrap' }}>
          {DATA.account.currency} {fmt(amount)}
        </div>
      )}
      <div style={{ fontSize: 22, fontWeight: 700, marginTop: amount != null ? 6 : 26, position: 'relative' }}>{title}</div>
      {sub && <div style={{ opacity: 0.7, marginTop: 8, fontSize: 15, maxWidth: 260, position: 'relative' }}>{sub}</div>}
      <button className="btn btn-gold" style={{ marginTop: 38, minWidth: 200, position: 'relative' }} onClick={onDone}>{doneLabel}</button>
    </div>
  );
}

Object.assign(window, { fmt, Money, Success });
