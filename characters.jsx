// characters.jsx — flat cartoon groom & bride + ring
// Exports to window: Groom, Bride, Ring
//
// ── QUICK EDIT MAP ───────────────────────────────────────────────────────────
// All doodle art lives in THIS file only. Each character is drawn in a local
// 300×600 box (origin top-left), symmetric around the centre line x = 150.
//   head circle ...... cy ≈ 150 (r ~58–60)      eyes ...... cy ≈ 148
//   forehead jewel ... cy ≈ 100                  smile ..... cy ≈ 182
//   turban / dupatta . y ≈ 0–110                 neck ...... y ≈ 206
//   outfit / body .... y ≈ 235–470               feet/shoes  y ≈ 560
//   reaching hand .... right edge (groom) / left edge (bride), y ≈ 370–390
// Colours come from window.THEME (T.gold, T.maroon, T.ivory, T.skinBride, …).
// To tweak: find the shape, change its coords or `fill`, refresh, push.
// ─────────────────────────────────────────────────────────────────────────────

const T = window.THEME;

// Both characters authored in a local 300×600 box, origin top-left.
// Returned as <g transform="translate(left, top)">. Center x = 150.

// ── Groom (sherwani + safa turban), facing screen-right ─────────────────────
function Groom() {
  return (
    <g>
      {/* shadow */}
      <ellipse cx="150" cy="572" rx="92" ry="16" fill={T.greenDeep} opacity="0.45" />

      {/* far arm (left side) */}
      <path d="M78 270 C40 300 30 360 36 410 C48 414 60 410 64 400 C66 360 82 312 104 296 Z" fill={T.ivory} />
      <path d="M78 270 C40 300 30 360 36 410 C48 414 60 410 64 400 C66 360 82 312 104 296 Z" fill="none" stroke={T.ivoryDim} strokeWidth="1.5" />
      <circle cx="44" cy="412" r="20" fill={T.skin} />

      {/* legs / churidar + mojari */}
      <rect x="118" y="470" width="28" height="92" rx="10" fill={T.ivory} stroke={T.ivoryDim} strokeWidth="1.2" />
      <rect x="156" y="470" width="28" height="92" rx="10" fill={T.ivory} stroke={T.ivoryDim} strokeWidth="1.2" />
      <path d="M112 560 q-8 12 10 14 l28 0 q6 -2 4 -14 Z" fill={T.maroon} />
      <path d="M152 560 q-6 12 12 14 l26 0 q6 -2 2 -14 Z" fill={T.maroon} />

      {/* sherwani body */}
      <path d="M70 258 Q90 232 150 232 Q210 232 230 258 L246 474 Q150 504 54 474 Z"
            fill={T.ivory} stroke={T.ivoryDim} strokeWidth="1.6" />
      {/* hem + placket */}
      <path d="M54 474 Q150 504 246 474" fill="none" stroke={T.gold} strokeWidth="4" />
      <line x1="150" y1="244" x2="150" y2="486" stroke={T.gold} strokeWidth="3" />
      <g fill={T.gold}>
        <circle cx="150" cy="290" r="3.4" /><circle cx="150" cy="324" r="3.4" />
        <circle cx="150" cy="358" r="3.4" /><circle cx="150" cy="392" r="3.4" />
      </g>
      {/* sash */}
      <path d="M70 258 Q150 300 230 258 L236 286 Q150 330 64 286 Z" fill={T.maroon} opacity="0.92" />
      {/* collar */}
      <path d="M132 234 L150 264 L168 234 Z" fill={T.maroon} />

      {/* neck */}
      <rect x="134" y="208" width="32" height="34" rx="10" fill={T.skin} />

      {/* head */}
      <circle cx="150" cy="150" r="60" fill={T.skin} />
      {/* beard */}
      <path d="M96 150 C96 210 132 224 150 224 C168 224 204 210 204 150 C196 188 160 196 150 196 C140 196 104 188 96 150 Z"
            fill={T.hair} />
      {/* cheeks */}
      <circle cx="120" cy="166" r="11" fill="#e0857a" opacity="0.35" />
      <circle cx="186" cy="166" r="11" fill="#e0857a" opacity="0.35" />
      {/* eyes (looking right) */}
      <circle cx="138" cy="146" r="6" fill={T.hair} />
      <circle cx="180" cy="146" r="6" fill={T.hair} />
      <path d="M128 132 Q140 126 150 132" fill="none" stroke={T.hair} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M170 132 Q182 126 192 132" fill="none" stroke={T.hair} strokeWidth="2.4" strokeLinecap="round" />
      {/* smile */}
      <path d="M150 182 Q162 190 174 180" fill="none" stroke={T.maroonDeep} strokeWidth="2.6" strokeLinecap="round" />

      {/* safa turban */}
      <path d="M86 96 Q92 36 150 32 Q208 36 214 96 Q150 70 86 96 Z" fill={T.gold} />
      <path d="M86 96 Q150 70 214 96" fill="none" stroke={T.maroon} strokeWidth="9" />
      <path d="M150 32 Q176 40 200 86" fill="none" stroke={T.goldPale} strokeWidth="3" opacity="0.8" />
      <path d="M150 32 Q124 40 100 86" fill="none" stroke={T.goldPale} strokeWidth="3" opacity="0.8" />
      {/* kalgi brooch + feather */}
      <circle cx="150" cy="60" r="8" fill={T.maroon} stroke={T.goldPale} strokeWidth="2" />
      <path d="M150 52 C162 30 158 18 168 8" fill="none" stroke={T.goldLight} strokeWidth="3" strokeLinecap="round" />

      {/* near arm reaching to center-right toward bride */}
      <path d="M222 262 C264 282 292 322 300 360 C290 372 276 372 268 364 C256 332 232 304 206 296 Z"
            fill={T.ivory} stroke={T.ivoryDim} strokeWidth="1.6" />
      {/* hand (offering) */}
      <circle cx="298" cy="372" r="22" fill={T.skin} />
      <path d="M298 352 q14 0 16 12 q2 12 -10 16" fill="none" stroke={T.skin} strokeWidth="8" strokeLinecap="round" />
    </g>
  );
}

// ── Bride (lehenga + dupatta), facing screen-left ───────────────────────────
function Bride() {
  return (
    <g>
      <ellipse cx="150" cy="576" rx="120" ry="18" fill={T.greenDeep} opacity="0.45" />

      {/* lehenga skirt */}
      <path d="M96 300 Q150 286 204 300 L268 540 Q150 576 32 540 Z"
            fill={T.maroon} stroke={T.maroonDeep} strokeWidth="2" />
      {/* skirt gold border + motifs */}
      <path d="M32 540 Q150 576 268 540" fill="none" stroke={T.gold} strokeWidth="6" />
      <path d="M44 504 Q150 536 256 504" fill="none" stroke={T.goldLight} strokeWidth="2.4" opacity="0.8" />
      <g fill={T.goldLight} opacity="0.85">
        <circle cx="96" cy="430" r="4" /><circle cx="150" cy="452" r="4" /><circle cx="204" cy="430" r="4" />
        <circle cx="122" cy="478" r="3.2" /><circle cx="178" cy="478" r="3.2" /><circle cx="150" cy="404" r="3.2" />
      </g>

      {/* choli top */}
      <path d="M108 236 Q150 224 192 236 L204 306 Q150 320 96 306 Z" fill={T.maroonDeep} />
      <path d="M108 236 Q150 224 192 236" fill="none" stroke={T.gold} strokeWidth="3" />

      {/* far arm */}
      <path d="M196 286 C236 304 262 344 268 388 C258 396 246 394 240 384 C232 348 210 320 184 312 Z" fill={T.skinBride} />

      {/* neck */}
      <rect x="134" y="206" width="32" height="36" rx="10" fill={T.skinBride} />
      {/* necklace */}
      <path d="M120 240 Q150 268 180 240" fill="none" stroke={T.gold} strokeWidth="3.5" />
      <circle cx="150" cy="262" r="5" fill={T.maroon} stroke={T.gold} strokeWidth="2" />

      {/* head */}
      <circle cx="150" cy="150" r="58" fill={T.skinBride} />
      {/* hair sides */}
      <path d="M92 150 Q90 96 150 92 Q210 96 208 150 Q208 120 150 116 Q92 120 92 150 Z" fill={T.hair} />
      {/* cheeks */}
      <circle cx="122" cy="166" r="11" fill="#e08a7d" opacity="0.4" />
      <circle cx="178" cy="166" r="11" fill="#e08a7d" opacity="0.4" />
      {/* eyes (looking left) */}
      <circle cx="120" cy="148" r="6.5" fill={T.hair} />
      <circle cx="162" cy="148" r="6.5" fill={T.hair} />
      <path d="M108 134 Q120 127 132 132" fill="none" stroke={T.hair} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M150 132 Q162 127 174 134" fill="none" stroke={T.hair} strokeWidth="2.4" strokeLinecap="round" />
      {/* lashes */}
      <path d="M114 142 l-6 -3 M126 140 l-3 -5" stroke={T.hair} strokeWidth="2" strokeLinecap="round" />
      {/* smile */}
      <path d="M132 182 Q150 192 168 182" fill="none" stroke={T.maroon} strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="150" cy="196" r="4" fill={T.maroon} opacity="0.5" />{/* lips hint */}

      {/* matha patti (gold bridal jewellery) */}
      <path d="M120 110 Q150 100 180 110" fill="none" stroke={T.gold} strokeWidth="2.4" />
      <path d="M150 104 l4 9 -4 7 -4 -7 Z" fill={T.gold} />
      <circle cx="150" cy="100" r="3" fill={T.goldLight} />

      {/* earrings */}
      <circle cx="92" cy="170" r="4.5" fill={T.gold} />
      <path d="M92 175 l0 16" stroke={T.gold} strokeWidth="2.5" /><circle cx="92" cy="194" r="4" fill={T.goldLight} />
      <circle cx="208" cy="170" r="4.5" fill={T.gold} />
      <path d="M208 175 l0 16" stroke={T.gold} strokeWidth="2.5" /><circle cx="208" cy="194" r="4" fill={T.goldLight} />

      {/* dupatta draped over head */}
      <path d="M70 150 Q70 56 150 50 Q230 56 230 150 Q230 96 150 96 Q70 96 70 150 Z"
            fill={T.green} opacity="0.94" />
      <path d="M70 150 Q70 56 150 50 Q230 56 230 150" fill="none" stroke={T.gold} strokeWidth="4" />
      {/* dupatta falling along right side */}
      <path d="M214 132 Q256 220 246 360 Q236 470 250 540 L286 540 Q300 470 290 360 Q286 230 244 150 Z"
            fill={T.green} opacity="0.5" />
      <path d="M214 132 Q256 220 246 360 Q236 470 250 540" fill="none" stroke={T.gold} strokeWidth="2.6" opacity="0.8" />

      {/* near arm reaching to center-left toward groom */}
      <path d="M104 290 C64 308 36 348 28 386 C38 396 52 394 58 384 C66 350 90 322 116 314 Z"
            fill={T.skinBride} />
      {/* bangles */}
      <g stroke={T.gold} strokeWidth="3" fill="none">
        <path d="M40 374 q-6 8 -8 16" /><path d="M48 366 q-6 8 -8 16" />
      </g>
      {/* hand reaching */}
      <circle cx="26" cy="388" r="21" fill={T.skinBride} />
      {/* mehndi dots */}
      <g fill={T.maroon} opacity="0.6"><circle cx="26" cy="388" r="3.5" /><circle cx="18" cy="380" r="2" /><circle cx="34" cy="380" r="2" /><circle cx="26" cy="398" r="2" /></g>
    </g>
  );
}

// ── Ring (gold band + sparkle), centered in a small box ─────────────────────
function Ring({ size = 86 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: 'visible' }}>
      <ellipse cx="50" cy="64" rx="26" ry="28" fill="none" stroke={T.gold} strokeWidth="9" />
      <ellipse cx="50" cy="64" rx="26" ry="28" fill="none" stroke={T.goldPale} strokeWidth="3" />
      {/* solitaire */}
      <path d="M50 14 l11 13 -11 14 -11 -14 Z" fill={T.ivory} stroke={T.goldPale} strokeWidth="2" />
      <path d="M39 27 l11 14 11 -14" fill="none" stroke={T.gold} strokeWidth="1.4" />
      <path d="M50 14 l0 27" stroke={T.gold} strokeWidth="1.2" />
    </svg>
  );
}

Object.assign(window, { Groom, Bride, Ring });
