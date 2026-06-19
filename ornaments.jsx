// ornaments.jsx — backgrounds, decorative motifs, particles
// Exports to window: THEME, GeoBackground, Particles, Crescent, StarBurst,
//   Divider, Paisley, Sparkle, GoldFrame

const THEME = {
  green:     '#0f3d2e',
  greenDeep: '#082018',
  greenMid:  '#124734',
  gold:      '#c9a227',
  goldLight: '#e6c878',
  goldPale:  '#f3e2ad',
  ivory:     '#f4ecd8',
  ivoryDim:  '#ddd1b0',
  maroon:    '#7a1f2b',
  maroonDeep:'#561420',
  skin:      '#e3ad7d',
  skinBride: '#eebd92',
  hair:      '#2c1d14',
};
window.THEME = THEME;

const { Easing: OEasing, clamp: oclamp, useTime: oUseTime } = window;

// ── Full-stage geometric lattice background ─────────────────────────────────
function GeoBackground({ w = 1080, h = 1920 }) {
  const t = oUseTime();
  // very slow parallax drift on the lattice
  const drift = (t * 4) % 120;
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: THEME.green }}>
      {/* radial depth */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(120% 80% at 50% 38%, ${THEME.greenMid} 0%, ${THEME.green} 45%, ${THEME.greenDeep} 100%)`,
      }} />
      {/* lattice */}
      <svg width={w} height={h} style={{ position: 'absolute', top: -drift, left: -drift, width: w + 240, height: h + 240, opacity: 0.13 }}>
        <defs>
          <pattern id="geoLattice" width="120" height="120" patternUnits="userSpaceOnUse">
            <g fill="none" stroke={THEME.gold} strokeWidth="1.4">
              <path d="M60 4 L116 60 L60 116 L4 60 Z" />
              <path d="M60 30 L90 60 L60 90 L30 60 Z" />
              <path d="M60 -56 L116 0 M4 0 L60 -56 M60 176 L116 120 M4 120 L60 176" />
              <path d="M-56 60 L0 116 M0 4 L-56 60 M176 60 L120 116 M120 4 L176 60" />
            </g>
            <g fill={THEME.gold}>
              <circle cx="60" cy="60" r="2.4" />
              <circle cx="0" cy="0" r="2.4" />
              <circle cx="120" cy="0" r="2.4" />
              <circle cx="0" cy="120" r="2.4" />
              <circle cx="120" cy="120" r="2.4" />
            </g>
          </pattern>
        </defs>
        <rect width={w + 240} height={h + 240} fill="url(#geoLattice)" />
      </svg>
      {/* edge vignette */}
      <div style={{
        position: 'absolute', inset: 0,
        boxShadow: `inset 0 0 220px 60px ${THEME.greenDeep}`,
      }} />
    </div>
  );
}

// ── Floating gold particles (persistent ambiance) ───────────────────────────
function Particles({ count = 30, w = 1080, h = 1920 }) {
  const t = oUseTime();
  const seeds = React.useMemo(() => {
    const a = [];
    for (let i = 0; i < count; i++) {
      a.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1.4 + Math.random() * 3.2,
        spd: 6 + Math.random() * 16,
        amp: 12 + Math.random() * 40,
        ph: Math.random() * Math.PI * 2,
        tw: 0.5 + Math.random() * 1.3,
        diamond: Math.random() > 0.5,
      });
    }
    return a;
  }, [count, w, h]);

  return (
    <svg width={w} height={h} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {seeds.map((s, i) => {
        const y = ((s.y - t * s.spd) % (h + 60) + (h + 60)) % (h + 60) - 30;
        const x = s.x + Math.sin(t * 0.5 + s.ph) * s.amp;
        const tw = 0.25 + 0.6 * (0.5 + 0.5 * Math.sin(t * s.tw + s.ph));
        return s.diamond ? (
          <rect key={i} x={x - s.r} y={y - s.r} width={s.r * 2} height={s.r * 2}
                fill={THEME.goldPale} opacity={tw} transform={`rotate(45 ${x} ${y})`} />
        ) : (
          <circle key={i} cx={x} cy={y} r={s.r} fill={THEME.goldLight} opacity={tw} />
        );
      })}
    </svg>
  );
}

// ── Crescent moon + star ────────────────────────────────────────────────────
function Crescent({ size = 120, color = THEME.gold, glow = true }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: 'visible' }}>
      {glow && <circle cx="42" cy="50" r="34" fill={color} opacity="0.12" />}
      <path d="M62 14 a38 38 0 1 0 0 72 a30 30 0 1 1 0 -72 Z" fill={color} />
      <path d="M78 30 l4.5 9.5 10.5 1.5 -7.6 7.4 1.8 10.4 -9.2 -4.9 -9.2 4.9 1.8 -10.4 -7.6 -7.4 10.5 -1.5 Z"
            fill={color} />
    </svg>
  );
}

// ── Ornamental divider ──────────────────────────────────────────────────────
function Divider({ width = 360, color = THEME.gold }) {
  return (
    <svg width={width} height="26" viewBox={`0 0 ${width} 26`} style={{ display: 'block' }}>
      <g stroke={color} strokeWidth="1.4" fill={color}>
        <line x1="0" y1="13" x2={width / 2 - 34} y2="13" />
        <line x1={width / 2 + 34} y1="13" x2={width} y2="13" />
        <circle cx="6" cy="13" r="2.5" stroke="none" />
        <circle cx={width - 6} cy="13" r="2.5" stroke="none" />
        <path d={`M${width / 2} 2 L${width / 2 + 16} 13 L${width / 2} 24 L${width / 2 - 16} 13 Z`} fill="none" />
        <path d={`M${width / 2} 7 L${width / 2 + 9} 13 L${width / 2} 19 L${width / 2 - 9} 13 Z`} fill={color} stroke="none" />
        <circle cx={width / 2 - 26} cy="13" r="2" stroke="none" />
        <circle cx={width / 2 + 26} cy="13" r="2" stroke="none" />
      </g>
    </svg>
  );
}

// ── Paisley / corner flourish (simple stylized buta) ────────────────────────
function Paisley({ size = 120, color = THEME.gold, flip = false, opacity = 1 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100"
         style={{ transform: flip ? 'scaleX(-1)' : 'none', opacity }}>
      <g fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round">
        <path d="M14 86 C14 40 40 14 70 14 C92 14 96 40 78 52 C64 61 44 56 44 40 C44 30 52 26 58 30" />
        <path d="M22 80 C24 50 44 30 66 28" strokeWidth="1.2" opacity="0.7" />
      </g>
      <g fill={color}>
        <circle cx="60" cy="40" r="3" />
        <circle cx="36" cy="70" r="2.2" />
        <circle cx="48" cy="84" r="1.8" />
        <circle cx="70" cy="22" r="2" />
      </g>
    </svg>
  );
}

// ── Single twinkle sparkle ──────────────────────────────────────────────────
function Sparkle({ x, y, size = 40, color = THEME.goldPale, opacity = 1 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40"
         style={{ position: 'absolute', left: x - size / 2, top: y - size / 2, opacity, pointerEvents: 'none' }}>
      <path d="M20 0 C21.5 13 27 18.5 40 20 C27 21.5 21.5 27 20 40 C18.5 27 13 21.5 0 20 C13 18.5 18.5 13 20 0 Z"
            fill={color} />
    </svg>
  );
}

Object.assign(window, { THEME, GeoBackground, Particles, Crescent, Divider, Paisley, Sparkle });
