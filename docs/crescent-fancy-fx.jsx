// crescent-fancy-fx.jsx — animation primitives for the fancy build
// Reads window.__FX = { on, full, amp, dur, glow, dust, tilt, count, ripple, patanim }
// Exports: useCountUp, GoldDust, TiltBox, fxReduced

function fxReduced() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Animated number: counts from the previously shown value to the target.
function useCountUp(target, { enabled = true, dur = 900 } = {}) {
  const fx = window.__FX || {};
  const on = enabled && !!fx.on && fx.count !== false && !fxReduced();
  const [v, setV] = React.useState(on ? 0 : target);
  const vRef = React.useRef(on ? 0 : target);
  React.useEffect(() => {
    if (!on) { vRef.current = target; setV(target); return; }
    const from = vRef.current;
    if (from === target) return;
    const d = Math.max(80, dur * (fx.dur || 1));
    let raf;
    const t0 = performance.now();
    const ease = (t) => 1 - Math.pow(1 - t, 3);
    const step = (now) => {
      const p = Math.min(1, (now - t0) / d);
      const val = from + (target - from) * ease(p);
      vRef.current = val;
      setV(val);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, on]);
  return v;
}

// Floating gold dust (ambient) or one-shot burst (success screens).
function GoldDust({ count = 24, burst = false, colors = ['#E4C879', '#EFDCA6', '#FFFFFF'], style }) {
  const fx = window.__FX || {};
  const show = !!fx.on && fx.dust !== false && !fxReduced();
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!show) return;
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let W = 1, H = 1;
    const size = () => {
      const r = cv.getBoundingClientRect();
      W = Math.max(1, cv.offsetWidth || r.width);
      H = Math.max(1, cv.offsetHeight || r.height);
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    const speed = 1 / (fx.dur || 1);
    const amp = fx.amp || 1;
    const rnd = (a, b) => a + Math.random() * (b - a);
    const spawn = (anywhere) => ({
      x: rnd(0, W), y: anywhere ? rnd(0, H) : H + 6,
      vy: -rnd(0.08, 0.32) * speed,
      r: rnd(0.8, 2.6), c: colors[(Math.random() * colors.length) | 0],
      tw: rnd(0, Math.PI * 2), tws: rnd(0.012, 0.045), sway: rnd(0.1, 0.5),
    });
    let ps = [];
    if (burst) {
      const n = Math.round(count * 2.4 * amp);
      for (let i = 0; i < n; i++) {
        const ang = rnd(0, Math.PI * 2), sp = rnd(1.2, 5) * speed;
        ps.push({
          x: W / 2, y: H * 0.36,
          vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 1.4,
          r: rnd(1.2, 3.4), c: colors[i % colors.length],
          life: 1, decay: rnd(0.006, 0.014) * speed,
        });
      }
    } else {
      const n = Math.round(count * amp);
      for (let i = 0; i < n; i++) ps.push(spawn(true));
    }
    let raf, dead = false;
    const tick = () => {
      ctx.clearRect(0, 0, W, H);
      let alive = 0;
      for (const p of ps) {
        if (burst) {
          p.x += p.vx; p.y += p.vy; p.vy += 0.07; p.vx *= 0.985; p.life -= p.decay;
          if (p.life <= 0) continue;
          alive++;
          ctx.globalAlpha = Math.max(0, p.life);
        } else {
          p.tw += p.tws;
          p.y += p.vy;
          p.x += Math.sin(p.tw) * p.sway * 0.3;
          if (p.y < -6) Object.assign(p, spawn(false));
          alive++;
          ctx.globalAlpha = 0.22 + 0.5 * (0.5 + 0.5 * Math.sin(p.tw * 2));
        }
        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (burst && !alive) return;
      if (!dead) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const ro = new ResizeObserver(size);
    ro.observe(cv);
    return () => { dead = true; cancelAnimationFrame(raf); ro.disconnect(); };
  }, [show, burst, count]);
  if (!show) return null;
  return (
    <canvas ref={ref} aria-hidden="true"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', ...style }}></canvas>
  );
}

// Pointer-tracking 3D tilt with glare highlight (mouse only — touch keeps scrolling).
function TiltBox({ children, max = 8, glare = true, radius = 22, className = '', style }) {
  const fx = window.__FX || {};
  const on = !!fx.on && fx.tilt !== false && !fxReduced();
  const ref = React.useRef(null);
  const [tilting, setTilting] = React.useState(false);
  const move = (e) => {
    if (!on || e.pointerType === 'touch') return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const m = max * (fx.amp || 1);
    el.style.transform = 'rotateX(' + ((0.5 - py) * m).toFixed(2) + 'deg) rotateY(' + ((px - 0.5) * m).toFixed(2) + 'deg)';
    el.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
    el.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
    if (!tilting) setTilting(true);
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = '';
    setTilting(false);
  };
  return (
    <div className="fx-tilt-wrap" onPointerMove={move} onPointerLeave={leave} style={style}>
      <div ref={ref} className={'fx-tilt ' + (tilting ? 'fx-tilting ' : '') + className} style={{ borderRadius: radius }}>
        {children}
        {glare && on && <div className="fx-tilt-glare" style={{ borderRadius: radius }}></div>}
      </div>
    </div>
  );
}

Object.assign(window, { useCountUp, GoldDust, TiltBox, fxReduced });
