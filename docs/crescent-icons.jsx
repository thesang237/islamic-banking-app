// crescent-icons.jsx — line icon set + Islamic geometric pattern
// Exports to window: Icon, Pattern, Crescent

const ICON_PATHS = {
  home: 'M3 10.5 12 3l9 7.5M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5',
  card: 'M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 10h18M7 15h4',
  grow: 'M4 19V5M4 19h16M8 16l3.5-4.5L14 14l4-6',
  give: 'M12 21s-7-4.5-9.5-9C1 8.5 2.5 5 6 5c2 0 3 1.3 3.7 2.3C10.5 6.3 11.5 5 13.5 5 17 5 18.6 8.5 17.3 11 15 15.5 12 21 12 21z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM5 20c0-3.3 3.1-5 7-5s7 1.7 7 5',
  bell: 'M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6M10 20a2 2 0 0 0 4 0',
  scan: 'M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M4 12h16',
  send: 'M21 3 3 10.5l7 2.5 2.5 7L21 3ZM10 13.5 21 3',
  request: 'M12 21V7m0 0-5 5m5-5 5 5M5 3h14',
  topup: 'M12 5v14M5 12h14',
  bill: 'M6 2h9l4 4v15a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1ZM14 2v5h5M8 13h8M8 17h5',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
  chevR: 'M9 5l7 7-7 7',
  chevL: 'M15 5l-7 7 7 7',
  chevD: 'M5 9l7 7 7-7',
  close: 'M6 6l12 12M18 6 6 18',
  check: 'M4 12.5 9.5 18 20 6',
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  eyeOff: 'M3 3l18 18M10.6 10.6a3 3 0 0 0 4 4M9.4 5.2A9.3 9.3 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3 3.8M6 6.5A16.6 16.6 0 0 0 2 12s3.5 7 10 7a9.5 9.5 0 0 0 3-.5',
  plus: 'M12 5v14M5 12h14',
  mosque: 'M12 2c1.5 2 3 3 3 5a3 3 0 0 1-6 0c0-2 1.5-3 3-5ZM4 21v-7a3 3 0 0 1 3-3M20 21v-7a3 3 0 0 0-3-3M9 21v-4a3 3 0 0 1 6 0v4M3 21h18',
  zakat: 'M12 3v18M8 7h6.5a2.5 2.5 0 0 1 0 5H8m0 0h7',
  shield: 'M12 3 5 6v5c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z M9 12l2 2 4-4',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2',
  compass: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM15.5 8.5l-2 5-5 2 2-5 5-2Z',
  calendar: 'M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6ZM4 9h16M8 3v4M16 3v4',
  pie: 'M12 3v9l7.5 4.5A9 9 0 1 0 12 3Z',
  star: 'M12 3l2.6 5.6 6 .7-4.4 4.1 1.2 6-5.4-3-5.4 3 1.2-6L3.4 9.3l6-.7L12 3Z',
  settings: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z M19.4 13a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V19a2 2 0 1 1-4 0 1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0-1.1-2.7H4a2 2 0 1 1 0-4 1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H10a1.6 1.6 0 0 0 1-1.5V4a2 2 0 1 1 4 0 1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V10a1.6 1.6 0 0 0 1.5 1H20a2 2 0 1 1 0 4 1.6 1.6 0 0 0-1.5 1Z',
  arrowUp: 'M12 19V5M5 12l7-7 7 7',
  arrowDown: 'M12 5v14M5 12l7 7 7-7',
  swap: 'M7 4 4 7l3 3M4 7h12M17 20l3-3-3-3M20 17H8',
  doc: 'M7 3h7l4 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM13 3v5h5',
  lock: 'M6 11V8a6 6 0 0 1 12 0v3M5 11h14a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1Z',
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L20 13l1 4v2a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18M12 3c2.5 2.5 3.5 6 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-6-3.5-9s1-6.5 3.5-9Z',
  sun: 'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM12 1v3M12 20v3M4 12H1M23 12h-3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2',
  trend: 'M3 17l6-6 4 4 8-8M21 7v5h-5',
  leaf: 'M5 21c0-9 6-14 15-15-1 9-6 14-15 15ZM5 21c2.5-5 5.5-7 9-9',
  filter: 'M3 5h18l-7 8v6l-4-2v-4L3 5Z',
  copy: 'M9 9h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1ZM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1',
  gift: 'M20 12v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-8M3 8h18v4H3zM12 8v13M12 8S11 4 8.5 4a2.5 2.5 0 0 0 0 5H12ZM12 8s1-4 3.5-4a2.5 2.5 0 0 1 0 5H12Z',
  fingerprint: 'M12 11a2 2 0 0 0-2 2c0 2 .5 4-1 6M12 7a6 6 0 0 0-6 6c0 1.5 0 3-1 4.5M16.5 16c.3-1 .5-2 .5-3a5 5 0 0 0-8-4M12 3a10 10 0 0 0-6.5 2.4M20.5 9A10 10 0 0 0 18 5.5M12 15c0 2.5-.3 5-1.5 7',
  trophy: 'M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4ZM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3',
  qr: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z',
};

function Icon({ name, size = 24, stroke = 2, color = 'currentColor', fill = 'none', style }) {
  const d = ICON_PATHS[name];
  const solid = name === 'dot';
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} style={style}
      stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      {d && <path d={d} />}
    </svg>
  );
}

// Crescent + star mark for the brand
function Crescent({ size = 24, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M16.5 3.2A9 9 0 1 0 20.8 15 7 7 0 0 1 16.5 3.2Z" fill={color} />
      <path d="M19 4.2l.7 1.6 1.6.7-1.6.7-.7 1.6-.7-1.6-1.6-.7 1.6-.7.7-1.6Z" fill={color} opacity="0.9" />
    </svg>
  );
}

// Islamic geometric pattern overlay (8-point stars / girih) as tiled SVG
function Pattern({ color = '#FFFFFF', opacity = 0.07, scale = 64, strokeWidth = 1 }) {
  const id = React.useMemo(() => 'pat' + Math.random().toString(36).slice(2, 8), []);
  return (
    <svg className="geo-pattern" width="100%" height="100%" style={{ position: 'absolute', inset: 0, opacity }}
      aria-hidden="true">
      <defs>
        <pattern id={id} width={scale} height={scale} patternUnits="userSpaceOnUse"
          patternTransform="rotate(0)">
          <g fill="none" stroke={color} strokeWidth={strokeWidth}>
            {/* 8-point star (khatam) built from two squares + connecting lines */}
            <rect x={scale*0.18} y={scale*0.18} width={scale*0.64} height={scale*0.64}
              transform={`rotate(0 ${scale*0.5} ${scale*0.5})`} />
            <rect x={scale*0.18} y={scale*0.18} width={scale*0.64} height={scale*0.64}
              transform={`rotate(45 ${scale*0.5} ${scale*0.5})`} />
            <circle cx={scale*0.5} cy={scale*0.5} r={scale*0.07} />
            {/* corner quarter motifs to interlock the tiling */}
            <path d={`M0 ${scale*0.5} L${scale*0.18} ${scale*0.5} M${scale*0.5} 0 L${scale*0.5} ${scale*0.18} M${scale} ${scale*0.5} L${scale*0.82} ${scale*0.5} M${scale*0.5} ${scale} L${scale*0.5} ${scale*0.82}`} />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

Object.assign(window, { Icon, Crescent, Pattern });
