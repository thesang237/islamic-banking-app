// crescent-onboarding.jsx — welcome + account opening
// Exports: Onboarding

function Onboarding({ onDone, setStatus }) {
  const [step, setStep] = React.useState(0);
  const [i, setI] = React.useState(0);          // value-prop slide index
  const [code, setCode] = React.useState(['', '', '', '']); // otp digits
  // 0 welcome, 1 value props (carousel), 2 phone, 3 otp, 4 id, 5 creating
  React.useEffect(() => { if (setStatus) setStatus(step === 0 || step === 5); }, [step, setStatus]);

  const slides = [
    { icon: 'mosque', title: 'Banking that honours your faith', body: 'A fully Sharia-compliant digital bank. No riba, no hidden interest — ever.' },
    { icon: 'grow', title: 'Grow with real profit-sharing', body: 'Mudarabah savings and 100% halal-screened investments, reviewed by our Sharia board.' },
    { icon: 'give', title: 'Zakat & Sadaqah, made effortless', body: 'Auto-calculate your zakat and give to verified causes in a tap.' },
  ];

  // step 0 — splash
  if (step === 0) {
    return (
      <div style={{ position: 'absolute', inset: 0, background: 'var(--hero-grad)', color: '#fff', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Pattern color="#fff" opacity={0.08} scale={72} />
        <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 36, textAlign: 'center' }}>
          <div style={{ width: 96, height: 96, borderRadius: 30, background: 'rgba(255,255,255,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.2)' }}>
            <Crescent size={56} color="var(--gold-400)" />
          </div>
          <div className="serif" style={{ fontSize: 44, fontWeight: 600, marginTop: 28, letterSpacing: '-0.01em', whiteSpace: 'nowrap' }}>Crescent One</div>
          <div className="amiri" style={{ fontSize: 22, marginTop: 12, color: 'var(--gold-300)' }}>بِسْمِ ٱللَّٰهِ</div>
          <div style={{ color: 'var(--hero-ink-2)', fontSize: 15, marginTop: 14, maxWidth: 280, lineHeight: 1.5 }}>The faith-first digital bank for Southeast Asia.</div>
        </div>
        <div style={{ position: 'relative', padding: '0 24px calc(40px + env(safe-area-inset-bottom))' }}>
          <button className="btn btn-gold btn-block" onClick={() => setStep(1)}>Open an account</button>
          <button className="btn btn-block" style={{ background: 'rgba(255,255,255,0.12)', color: '#fff', marginTop: 12 }} onClick={onDone}>I already have an account</button>
        </div>
      </div>
    );
  }

  // step 1 — value props
  if (step === 1) {
    const s = slides[i];
    return (
      <div style={{ position: 'absolute', inset: 0, background: 'var(--bg)', color: 'var(--ink)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '60px 20px 0' }}>
          <button className="chip" onClick={onDone}>Skip</button>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 36, textAlign: 'center' }}>
          <div className="hero" style={{ width: 150, height: 150, borderRadius: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            <Pattern color="#fff" opacity={0.1} scale={50} />
            <Icon name={s.icon} size={66} color="var(--gold-300)" style={{ position: 'relative' }} />
          </div>
          <div style={{ fontSize: 26, fontWeight: 800, marginTop: 36, letterSpacing: '-0.02em', maxWidth: 300 }}>{s.title}</div>
          <div className="muted" style={{ fontSize: 15, marginTop: 12, maxWidth: 300, lineHeight: 1.55 }}>{s.body}</div>
        </div>
        <div style={{ display: 'flex', gap: 7, justifyContent: 'center', marginBottom: 26 }}>
          {slides.map((_, k) => <span key={k} style={{ width: k === i ? 22 : 7, height: 7, borderRadius: 99, background: k === i ? 'var(--teal-500)' : 'var(--line-2)', transition: 'all .2s' }} />)}
        </div>
        <div style={{ padding: '0 24px calc(40px + env(safe-area-inset-bottom))' }}>
          <button className="btn btn-primary btn-block" onClick={() => i < slides.length - 1 ? setI(i + 1) : setStep(2)}>{i < slides.length - 1 ? 'Next' : 'Get started'}</button>
        </div>
      </div>
    );
  }

  // step 2 — phone, 3 — otp, 4 — ID verify
  const Frame = ({ children, title, sub, n }) => (
    <div style={{ position: 'absolute', inset: 0, background: 'var(--bg)', color: 'var(--ink)', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '60px 20px 8px' }}>
        <button className="icon-btn" onClick={() => setStep(step - 1)}><Icon name="chevL" size={20} /></button>
        <div style={{ flex: 1, height: 6, borderRadius: 99, background: 'var(--surface-sunk)', overflow: 'hidden' }}>
          <i style={{ display: 'block', height: '100%', width: (n / 3 * 100) + '%', background: 'var(--teal-500)', borderRadius: 99, transition: 'width .3s' }} />
        </div>
        <span className="muted" style={{ fontSize: 13, fontWeight: 700 }}>{n}/3</span>
      </div>
      <div style={{ padding: '20px 24px 0' }}>
        <div style={{ fontSize: 25, fontWeight: 800, letterSpacing: '-0.02em' }}>{title}</div>
        <div className="muted" style={{ fontSize: 14.5, marginTop: 6, lineHeight: 1.5 }}>{sub}</div>
      </div>
      <div style={{ flex: 1, padding: 24, display: 'flex', flexDirection: 'column' }}>{children}</div>
    </div>
  );

  if (step === 2) {
    return (
      <Frame n={1} title="What’s your number?" sub="We’ll send a one-time code to verify it’s really you.">
        <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 16px', background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 14, fontWeight: 700 }}>🇲🇾 +60</div>
          <input autoFocus placeholder="12 345 6789" style={{ flex: 1, padding: '16px', background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 14, fontFamily: 'inherit', fontSize: 17, fontWeight: 600, color: 'var(--ink)', outline: 'none' }} />
        </div>
        <div style={{ flex: 1 }} />
        <div className="muted" style={{ fontSize: 11.5, textAlign: 'center', marginBottom: 14, lineHeight: 1.5 }}>By continuing you agree to our Terms & our Sharia-compliance charter.</div>
        <button className="btn btn-primary btn-block" onClick={() => setStep(3)}>Send code</button>
      </Frame>
    );
  }

  if (step === 3) {
    const set = (idx, v) => setCode(c => c.map((x, k) => k === idx ? v.slice(-1) : x));
    const filled = code.every(c => c);
    return (
      <Frame n={2} title="Enter your code" sub="Sent to +60 12 345 6789 · this is a demo, type anything.">
        <div style={{ display: 'flex', gap: 12, marginTop: 12, justifyContent: 'center' }}>
          {code.map((c, i) => (
            <input key={i} value={c} inputMode="numeric" onChange={e => set(i, e.target.value)} style={{ width: 60, height: 70, textAlign: 'center', fontSize: 28, fontWeight: 700, background: 'var(--surface)', border: '2px solid ' + (c ? 'var(--teal-500)' : 'var(--line)'), borderRadius: 16, color: 'var(--ink)', outline: 'none', fontFamily: 'inherit' }} />
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: 20 }}><button className="chip">Resend in 0:24</button></div>
        <div style={{ flex: 1 }} />
        <button className="btn btn-primary btn-block" style={{ opacity: filled ? 1 : 0.4 }} disabled={!filled} onClick={() => setStep(4)}>Verify</button>
      </Frame>
    );
  }

  if (step === 4) {
    return (
      <Frame n={3} title="Verify your identity" sub="A quick eKYC check keeps your account secure and Sharia-compliant.">
        <div style={{ marginTop: 10 }}>
          {[['scan', 'Scan MyKad / passport', 'Government ID'], ['user', 'Take a selfie', 'Liveness check'], ['doc', 'Confirm details', 'Name, address, NRIC']].map(([ic, t, s], i) => (
            <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '16px 0', borderBottom: i < 2 ? '1px solid var(--line)' : 'none' }}>
              <span style={{ width: 46, height: 46, borderRadius: 14, background: 'var(--teal-100)', color: 'var(--teal-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={ic} size={22} /></span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{t}</div>
                <div className="muted" style={{ fontSize: 12.5 }}>{s}</div>
              </div>
              <Icon name="chevR" size={18} color="var(--ink-3)" />
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 9, marginTop: 18, padding: 14, background: 'var(--teal-100)', borderRadius: 14 }}>
          <Icon name="lock" size={17} color="var(--teal-700)" style={{ flexShrink: 0, marginTop: 1 }} />
          <div style={{ fontSize: 12.5, color: 'var(--teal-800)', lineHeight: 1.5 }}>Bank-grade encryption. Your data is never sold and never used for interest-based lending.</div>
        </div>
        <div style={{ flex: 1 }} />
        <button className="btn btn-primary btn-block" onClick={() => { setStep(5); setTimeout(onDone, 2200); }}>Verify & open account</button>
      </Frame>
    );
  }

  // step 5 — creating
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'var(--hero-grad)', color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      <Pattern color="#fff" opacity={0.08} scale={70} />
      <div style={{ position: 'relative', width: 70, height: 70, borderRadius: 99, border: '4px solid rgba(255,255,255,0.2)', borderTopColor: 'var(--gold-400)', animation: 'spin 0.9s linear infinite' }} />
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      <div style={{ position: 'relative', fontSize: 19, fontWeight: 700, marginTop: 28 }}>Opening your account…</div>
      <div style={{ position: 'relative', color: 'var(--hero-ink-2)', fontSize: 14, marginTop: 8 }}>Setting up your no-riba Wadiah account</div>
    </div>
  );
}

Object.assign(window, { Onboarding });
