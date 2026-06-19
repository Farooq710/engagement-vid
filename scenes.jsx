// scenes.jsx — Bismillah, Ring exchange, Envelope→Details finale
// Exports to window: BismillahScene, RingScene, FinaleScene, TimeLabel

const ST = window.THEME;
const { useTime, useSprite, Sprite, Easing, interpolate, animate, clamp,
        GeoBackground, Particles, Crescent, Divider, Paisley, Sparkle,
        Groom, Bride, Ring } = window;

const FONT_AR = "'Amiri', serif";
const FONT_SER = "'Cormorant Garamond', serif";
const FONT_SCR = "'Pinyon Script', cursive";

// small reveal helper: returns {opacity, ty}
function rev(t, start, dur = 0.6, rise = 26) {
  const p = clamp((t - start) / dur, 0, 1);
  const e = Easing.easeOutCubic(p);
  return { opacity: e, ty: (1 - e) * rise };
}
function fade(t, a, b) { return clamp((t - a) / (b - a), 0, 1); }

// ── Scene 1: Bismillah (0–5) ────────────────────────────────────────────────
function BismillahScene() {
  const t = useTime();
  const out = 1 - fade(t, 4.3, 5.0);

  const cres = rev(t, 0.3, 1.0, 0);
  const cresScale = animate({ from: 0.6, to: 1, start: 0.3, end: 1.3, ease: Easing.easeOutBack })(t);
  const ar = rev(t, 0.9, 1.1, 0);
  const arScale = animate({ from: 0.86, to: 1, start: 0.9, end: 2.0, ease: Easing.easeOutCubic })(t);
  const divW = animate({ from: 0, to: 380, start: 1.9, end: 2.7, ease: Easing.easeOutCubic })(t);
  const en = rev(t, 2.5, 0.8);

  return (
    <div style={{ position: 'absolute', inset: 0, opacity: out,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 40 }}>
      <div style={{ opacity: cres.opacity, transform: `scale(${cresScale})` }}>
        <Crescent size={150} color={ST.goldLight} />
      </div>
      <div dir="rtl" style={{
        fontFamily: FONT_AR, fontSize: 130, fontWeight: 700, color: ST.goldPale,
        opacity: ar.opacity, transform: `scale(${arScale})`, lineHeight: 1.5,
        textAlign: 'center', textShadow: `0 4px 40px rgba(230,200,120,0.35)`, padding: '0 60px',
      }}>
        بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
      </div>
      <div style={{ height: 26, overflow: 'hidden' }}>
        <Divider width={Math.max(2, divW)} color={ST.gold} />
      </div>
      <div style={{
        fontFamily: FONT_SER, fontStyle: 'italic', fontSize: 34, color: ST.ivory,
        opacity: en.opacity, transform: `translateY(${en.ty}px)`, letterSpacing: '0.04em',
        textAlign: 'center', maxWidth: 760,
      }}>
        In the name of Allah, the Most Gracious, the Most Merciful
      </div>
    </div>
  );
}

// ── Scene 2: Ring exchange (5–14) ───────────────────────────────────────────
function CrossRing({ diamond }) {
  const G = ST.gold, GP = ST.goldPale, GD = '#9c7a1c', IV = ST.ivory;
  return (
    <svg width="300" height="300" viewBox="0 0 300 300" style={{ overflow: 'visible' }}>
      <ellipse cx="150" cy="262" rx="86" ry="14" fill="#000" opacity="0.12" />
      <circle cx="150" cy="155" r="100" fill="none" stroke={GD} strokeWidth="27" />
      <circle cx="150" cy="155" r="100" fill="none" stroke={G} strokeWidth="20" />
      <circle cx="150" cy="155" r="100" fill="none" stroke={GP} strokeWidth="5"
              opacity="0.75" strokeLinecap="round" strokeDasharray="58 520" strokeDashoffset="-46" />
      {diamond && (
        <g>
          <path d="M150 24 l21 23 -21 25 -21 -25 Z" fill={IV} stroke={GP} strokeWidth="2.5" />
          <path d="M129 47 l21 25 21 -25" fill="none" stroke={G} strokeWidth="1.6" />
          <path d="M150 24 l0 48" stroke={G} strokeWidth="1.4" />
          <circle cx="150" cy="18" r="3" fill={GP} />
        </g>
      )}
    </svg>
  );
}

function RingScene() {
  const t = useTime();
  const out = 1 - fade(t, 13.2, 14.0);

  // two rings slide in from opposite sides, tilt, and settle crossed
  const gOff = animate({ from: -480, to: -48, start: 5.2, end: 6.9, ease: Easing.easeOutBack })(t);
  const bOff = animate({ from: 480, to: 48, start: 5.4, end: 7.1, ease: Easing.easeOutBack })(t);
  const gRot = animate({ from: -48, to: -15, start: 5.2, end: 7.1, ease: Easing.easeOutCubic })(t);
  const bRot = animate({ from: 48, to: 15, start: 5.4, end: 7.3, ease: Easing.easeOutCubic })(t);
  const pop  = animate({ from: 0.6, to: 1, start: 5.2, end: 7.0, ease: Easing.easeOutBack })(t);
  const bobG = t > 7 ? Math.sin((t - 7) * 1.5) * 7 : 0;
  const bobB = t > 7 ? Math.sin((t - 7) * 1.5 + 0.8) * 7 : 0;
  // flash ring expanding once as they meet
  const flashP = clamp((t - 6.9) / 0.6, 0, 1);
  const flashR = flashP * 160;
  const flashOp = (flashP > 0 && flashP < 1) ? (1 - flashP) * 0.85 : 0;

  // sparkle burst around ring 7.5–9.0
  const burst = fade(t, 7.5, 7.9) * (1 - fade(t, 8.6, 9.4));
  const sparks = [
    [0, -60], [56, -22], [44, 40], [-44, 40], [-56, -22], [20, -70], [-20, 64],
  ];

  // caption
  const cap = rev(t, 9.2, 0.9);
  const capOut = 1 - fade(t, 12.6, 13.2);

  const ringCx = 540, ringCy = 880;

  return (
    <div style={{ position: 'absolute', inset: 0, opacity: out }}>
      {/* groom ring */}
      <div style={{ position: 'absolute', left: ringCx, top: ringCy,
        transform: `translate(-50%,-50%) translateX(${gOff}px) translateY(${bobG}px) rotate(${gRot}deg) scale(${pop})`,
        filter: 'drop-shadow(0 8px 20px rgba(0,0,0,0.35)) drop-shadow(0 0 22px rgba(230,200,120,0.55))', zIndex: 2 }}>
        <CrossRing />
      </div>
      {/* bride ring (with solitaire) — drawn after, sits in front */}
      <div style={{ position: 'absolute', left: ringCx, top: ringCy,
        transform: `translate(-50%,-50%) translateX(${bOff}px) translateY(${bobB}px) rotate(${bRot}deg) scale(${pop})`,
        filter: 'drop-shadow(0 8px 20px rgba(0,0,0,0.35)) drop-shadow(0 0 22px rgba(230,200,120,0.7))', zIndex: 3 }}>
        <CrossRing diamond />
      </div>

      {/* flash burst ring */}
      <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <circle cx={ringCx} cy={ringCy} r={Math.max(1, flashR)} fill="none" stroke={ST.goldPale} strokeWidth={5 * (1 - flashP)} opacity={flashOp} />
      </svg>
      {/* sparkle burst */}
      {sparks.map(([dx, dy], i) => (
        <Sparkle key={i} x={ringCx + dx} y={ringCy + dy}
                 size={26 + (i % 3) * 10} color={ST.goldPale}
                 opacity={burst * (0.5 + 0.5 * Math.sin(t * 6 + i))} />
      ))}

      {/* caption */}
      <div style={{
        position: 'absolute', left: 0, right: 0, top: 1130, textAlign: 'center',
        opacity: cap.opacity * capOut, transform: `translateY(${cap.ty}px)`,
      }}>
        <div style={{ fontFamily: FONT_SCR, fontSize: 76, color: ST.goldLight, lineHeight: 1 }}>
          Two hearts, One promise
        </div>
      </div>
    </div>
  );
}

// ── Scene 2.5: Shayari blessing (13.6–23.3) ─────────────────────────────────
function ShayariScene() {
  const t = useTime();
  const inn = fade(t, 13.7, 14.2);
  const out = 1 - fade(t, 22.1, 23.2);
  const intro = rev(t, 13.9, 0.7);
  const orn = rev(t, 14.5, 0.6, 0);
  const l1 = rev(t, 15.1, 0.9, 30);
  const l2 = rev(t, 16.0, 0.9, 30);
  const l3 = rev(t, 17.2, 0.9, 30);
  const l4 = rev(t, 18.1, 0.9, 30);
  const drift = Math.sin((t - 13.7) * 0.5) * 6;

  const lineStyle = {
    fontFamily: FONT_SER, fontStyle: 'italic', fontWeight: 500, fontSize: 42,
    color: ST.goldPale, lineHeight: 1.35, maxWidth: 960, whiteSpace: 'nowrap',
    textShadow: '0 2px 24px rgba(0,0,0,0.4)',
  };

  return (
    <div style={{ position: 'absolute', inset: 0, opacity: inn * out,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      gap: 28, padding: '0 60px', textAlign: 'center', transform: `translateY(${drift}px)` }}>

      <div style={{ fontFamily: FONT_SER, fontStyle: 'italic', fontSize: 38, color: ST.ivory,
        letterSpacing: '0.03em', lineHeight: 1.35, maxWidth: 760, textWrap: 'balance',
        opacity: intro.opacity, transform: `translateY(${intro.ty}px)` }}>
        Let&rsquo;s bless them on this occasion with your presence and prayers
      </div>

      <div style={{ opacity: orn.opacity }}><Divider width={300} color={ST.gold} /></div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
        <div style={{ ...lineStyle, opacity: l1.opacity, transform: `translateY(${l1.ty}px)` }}>
          Is tarah mehk&#257; kare ye ghar sab k&#257; ghar y&#257; Khud&#257;,
        </div>
        <div style={{ ...lineStyle, opacity: l2.opacity, transform: `translateY(${l2.ty}px)` }}>
          Phool jaise mehakte rahein, jaise Mad&#299;ne k&#299; sad&#257;.
        </div>
        <div style={{ ...lineStyle, marginTop: 18, opacity: l3.opacity, transform: `translateY(${l3.ty}px)` }}>
          Dulh&#257;-dulhan &#257;fiyat se umar bit&#257;yein dar&#257;z,
        </div>
        <div style={{ ...lineStyle, opacity: l4.opacity, transform: `translateY(${l4.ty}px)` }}>
          Do-jah&#257;&#241; k&#299; ne&rsquo;maton se bh&#299; inhein, Maul&#257;, naw&#257;z!
        </div>
      </div>
    </div>
  );
}

// ── Scene 3: Envelope opens → Details card (begins ~21s) ────────────────────
function FinaleScene() {
  const t = useTime() - 9.5;

  const MAPS_URL = 'https://maps.app.goo.gl/acxvHQg7pnRTUb556';
  const QR_SRC = 'https://api.qrserver.com/v1/create-qr-code/?size=260x260&margin=0&qzone=1&data='
    + encodeURIComponent(MAPS_URL) + '&color=0f3d2e&bgcolor=f4ecd8';

  // ENVELOPE -------------------------------------------------------------
  const envIn = fade(t, 13.6, 14.0);
  const envDrop = animate({ from: -260, to: 0, start: 13.6, end: 14.4, ease: Easing.easeOutBack })(t);
  const envScale = animate({ from: 0.7, to: 1, start: 13.6, end: 14.4, ease: Easing.easeOutBack })(t);
  // envelope sinks + fades as card rises
  const envSink = animate({ from: 0, to: 220, start: 16.2, end: 17.6, ease: Easing.easeInCubic })(t);
  const envOut = 1 - fade(t, 16.3, 17.4);
  // flap open
  const flapOpen = animate({ from: 0, to: -171, start: 14.8, end: 15.8, ease: Easing.easeInOutCubic })(t);
  const flapZ = t < 14.9 ? 6 : 2;
  // seal pulse before opening
  const sealOn = envIn * (1 - fade(t, 14.6, 14.9));
  const sealPulse = 1 + 0.12 * Math.sin(t * 9) * fade(t, 14.0, 14.6);

  const envW = 660, envH = 430;
  const envLeft = 540 - envW / 2;
  const envTop = 880;

  // CARD -----------------------------------------------------------------
  // emerges from envelope, scales to full, settles centered
  const cardRise = clamp((t - 15.6) / 1.7, 0, 1);
  const cardScale = interpolate([15.6, 17.3], [0.30, 1], Easing.easeOutCubic)(t);
  // center y travels from inside envelope up to screen center
  const cardCy = interpolate([15.6, 17.3], [1010, 960], Easing.easeOutCubic)(t);
  const cardOpacity = fade(t, 15.6, 15.9);
  const cardW = 760, cardH = 1100;

  // hold zoom (ken burns) after settle
  const holdZoom = t > 17.6 ? 1 + 0.018 * Math.sin((t - 17.6) * 0.4) + (t - 17.6) * 0.0016 : 1;
  const finalScale = (t < 17.3 ? cardScale : holdZoom);

  // content reveals
  const c = {
    cres:  rev(t, 17.7, 0.7, 0),
    bless: rev(t, 18.2, 0.6),
    occ:   rev(t, 18.7, 0.7),
    n1:    rev(t, 19.7, 0.6),
    amp:   rev(t, 20.2, 0.6, 0),
    n2:    rev(t, 20.6, 0.6),
    div:   rev(t, 21.5, 0.6),
    date:  rev(t, 22.1, 0.6),
    venue: rev(t, 22.8, 0.6),
    qr:    rev(t, 23.5, 0.7),
  };
  const occScale = animate({ from: 0.8, to: 1, start: 18.7, end: 19.6, ease: Easing.easeOutBack })(t);
  const cornersOp = fade(t, 23.2, 24.0);

  // final sparkle shimmer over card
  const shimmer = fade(t, 24.5, 25.2);

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {/* ENVELOPE */}
      <div style={{
        position: 'absolute', left: envLeft, top: envTop,
        width: envW, height: envH, opacity: envIn * envOut,
        transform: `translateY(${envDrop + envSink}px) scale(${envScale})`,
        transformOrigin: 'center bottom', zIndex: 2,
      }}>
        {/* back */}
        <div style={{ position: 'absolute', inset: 0, background: ST.maroonDeep, borderRadius: 14 }} />
        {/* left/right + bottom inner */}
        <div style={{ position: 'absolute', inset: 0, background: ST.maroon, borderRadius: 14,
          clipPath: 'polygon(0 0, 50% 46%, 100% 0, 100% 100%, 0 100%)' }} />
        {/* front pocket (triangle up) */}
        <div style={{ position: 'absolute', left: 0, bottom: 0, width: '100%', height: '100%',
          background: `linear-gradient(180deg, ${ST.maroon}, ${ST.maroonDeep})`,
          clipPath: 'polygon(0 38%, 50% 100%, 100% 38%, 100% 100%, 0 100%)',
          borderRadius: 14, zIndex: 4,
          boxShadow: 'inset 0 2px 0 rgba(243,226,173,0.15)' }} />
        <div style={{ position: 'absolute', left: 0, bottom: 0, width: '100%', height: '100%',
          clipPath: 'polygon(0 38%, 50% 100%, 100% 38%)', zIndex: 4,
          borderBottom: 'none', border: `2px solid ${ST.gold}`, opacity: 0.5,
          WebkitMaskImage: 'linear-gradient(180deg, #000, #000)' }} />
        {/* top flap */}
        <div style={{
          position: 'absolute', left: 0, top: 0, width: '100%', height: '58%',
          background: `linear-gradient(180deg, ${ST.maroon}, ${ST.maroonDeep})`,
          clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
          transform: `rotateX(${flapOpen}deg)`, transformOrigin: 'top center',
          transformStyle: 'preserve-3d', zIndex: flapZ, borderRadius: '14px 14px 0 0',
          borderBottom: `2px solid ${ST.gold}`,
        }} />
        {/* seal */}
        <div style={{
          position: 'absolute', left: '50%', top: '34%', width: 66, height: 66,
          transform: `translate(-50%,-50%) scale(${sealPulse})`, opacity: sealOn, zIndex: 7,
          borderRadius: '50%', background: `radial-gradient(circle at 38% 34%, ${ST.gold}, ${ST.maroon})`,
          border: `2px solid ${ST.goldPale}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: FONT_SCR, fontSize: 34, color: ST.goldPale,
          boxShadow: '0 6px 18px rgba(0,0,0,0.4)',
        }}>F&amp;B</div>
      </div>

      {/* DETAILS CARD */}
      <div style={{
        position: 'absolute', left: 540 - cardW / 2, top: cardCy - cardH / 2,
        width: cardW, height: cardH, opacity: cardOpacity, zIndex: 5,
        transform: `scale(${finalScale})`, transformOrigin: 'center center',
        background: `linear-gradient(160deg, #fbf5e6, ${ST.ivory})`,
        borderRadius: 14, border: `2px solid ${ST.gold}`,
        boxShadow: '0 40px 90px rgba(0,0,0,0.5)',
        padding: 30,
      }}>
        {/* inner frame */}
        <div style={{ position: 'absolute', inset: 18, border: `1.4px solid ${ST.gold}`, borderRadius: 8, opacity: 0.65 }} />

        {/* corner paisleys */}
        <div style={{ position: 'absolute', left: 26, top: 26, opacity: cornersOp }}><Paisley size={104} color={ST.gold} /></div>
        <div style={{ position: 'absolute', right: 26, top: 26, opacity: cornersOp }}><Paisley size={104} color={ST.gold} flip /></div>
        <div style={{ position: 'absolute', left: 26, bottom: 26, opacity: cornersOp, transform: 'scaleY(-1)' }}><Paisley size={104} color={ST.gold} /></div>
        <div style={{ position: 'absolute', right: 26, bottom: 26, opacity: cornersOp, transform: 'scale(-1,-1)' }}><Paisley size={104} color={ST.gold} /></div>

        {/* content */}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: 12, padding: '0 54px 140px', textAlign: 'center' }}>
          <div style={{ opacity: c.cres.opacity }}><Crescent size={60} color={ST.gold} glow={false} /></div>
          <div style={{ fontFamily: FONT_SER, fontSize: 23, letterSpacing: '0.3em', textTransform: 'uppercase',
            color: ST.maroon, opacity: c.bless.opacity, transform: `translateY(${c.bless.ty}px)`, fontWeight: 600, whiteSpace: 'nowrap' }}>
            With the blessings of the Almighty
          </div>
          <div style={{ fontFamily: FONT_SCR, fontSize: 92, color: ST.gold, lineHeight: 0.9,
            opacity: c.occ.opacity, transform: `scale(${occScale})`,
            textShadow: '0 2px 0 rgba(122,31,43,0.12)' }}>
            Engagement
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0, marginTop: 2 }}>
            <div style={{ fontFamily: FONT_SER, fontSize: 58, fontWeight: 600, color: ST.greenDeep, letterSpacing: '0.02em',
              whiteSpace: 'nowrap', lineHeight: 1.15, opacity: c.n1.opacity, transform: `translateY(${c.n1.ty}px)` }}>Feroz Khan</div>
            <div style={{ fontFamily: FONT_SCR, fontSize: 60, color: ST.maroon, lineHeight: 0.9, margin: '2px 0',
              opacity: c.amp.opacity }}>&amp;</div>
            <div style={{ fontFamily: FONT_SER, fontSize: 58, fontWeight: 600, color: ST.greenDeep, letterSpacing: '0.02em',
              whiteSpace: 'nowrap', lineHeight: 1.15, opacity: c.n2.opacity, transform: `translateY(${c.n2.ty}px)` }}>Bushra Begum</div>
          </div>

          <div style={{ opacity: c.div.opacity, transform: `translateY(${c.div.ty}px)`, marginTop: 2 }}>
            <Divider width={400} color={ST.gold} />
          </div>

          <div style={{ fontFamily: FONT_SER, fontSize: 32, letterSpacing: '0.14em', color: ST.green, fontWeight: 600,
            opacity: c.date.opacity, transform: `translateY(${c.date.ty}px)`, textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
            Sunday &middot; 12<sup style={{ fontSize: '0.55em' }}>th</sup> July 2026
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7,
            opacity: c.venue.opacity, transform: `translateY(${c.venue.ty}px)`, marginTop: 2 }}>
            <div style={{ fontFamily: FONT_SER, fontWeight: 600, fontSize: 31, color: ST.green,
              letterSpacing: '0.03em', whiteSpace: 'nowrap' }}>
              Afzal Nagar Mini Function Hall
            </div>
            <div style={{ fontFamily: FONT_SER, fontStyle: 'italic', fontSize: 27, color: ST.maroon,
              lineHeight: 1.45, maxWidth: 640 }}>
              Behind Afzalnagar Masjid, Afzal Nagar Colony, Teegalguda Main Road, Malakpet, Hyderabad &ndash; 500036
            </div>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 9, marginTop: 6,
                fontFamily: FONT_SER, fontSize: 23, fontWeight: 600, letterSpacing: '0.03em',
                color: ST.ivory, textDecoration: 'none', padding: '9px 24px', borderRadius: 999,
                background: ST.green, border: `1.5px solid ${ST.gold}`, cursor: 'pointer',
                whiteSpace: 'nowrap', boxShadow: '0 6px 16px rgba(0,0,0,0.25)' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M12 22s7-6.6 7-12a7 7 0 1 0-14 0c0 5.4 7 12 7 12Z" fill={ST.gold} />
                <circle cx="12" cy="10" r="2.6" fill={ST.green} />
              </svg>
              View on Google Maps
            </a>
          </div>
        </div>

        {/* QR code to the venue location */}
        <div style={{ position: 'absolute', left: '50%', bottom: 50,
          transform: `translate(-50%, ${c.qr.ty}px)`, opacity: c.qr.opacity,
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, zIndex: 6 }}>
          <img src={QR_SRC} width="116" height="116" alt="Scan for location"
            style={{ borderRadius: 8, border: `2px solid ${ST.gold}`, background: ST.ivory, padding: 5,
              boxShadow: '0 4px 12px rgba(0,0,0,0.18)' }} />
          <div style={{ fontFamily: FONT_SER, fontSize: 17, letterSpacing: '0.16em',
            textTransform: 'uppercase', color: ST.maroon, fontWeight: 600 }}>
            Scan for directions
          </div>
        </div>

        {/* shimmer sweep */}
        <div style={{ position: 'absolute', inset: 0, borderRadius: 14, overflow: 'hidden', pointerEvents: 'none' }}>
          <div style={{ position: 'absolute', top: 0, bottom: 0, width: 220,
            left: `${-30 + shimmer * 130}%`,
            background: 'linear-gradient(105deg, transparent, rgba(255,255,255,0.5), transparent)',
            transform: 'skewX(-18deg)', opacity: shimmer > 0 && shimmer < 1 ? 1 : 0 }} />
        </div>
      </div>
    </div>
  );
}

// ── per-second timestamp label for commenting ───────────────────────────────
function TimeLabel() {
  const t = useTime();
  React.useEffect(() => {
    const root = document.getElementById('video-root');
    if (root) root.setAttribute('data-screen-label', `t=${Math.floor(t)}s`);
  }, [Math.floor(t)]);
  return null;
}

Object.assign(window, { BismillahScene, RingScene, ShayariScene, FinaleScene, TimeLabel });
