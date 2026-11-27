import type { ReactNode } from 'react';

const FLAG_COLORS = [
  'var(--accent)',
  'var(--surface)',
  'var(--bunting-blue)',
  'var(--mustard)',
];

/** Reusable sagging jute rope with alternating red, cream, blue and mustard fête flags. */
export function BuntingLine({
  count = 14,
  className = '',
  compact = false,
}: {
  count?: number;
  className?: string;
  compact?: boolean;
}) {
  const width = 1200;
  const height = compact ? 44 : 68;
  const sag = compact ? 18 : 30;
  const flagH = compact ? 22 : 32;
  const step = width / count;

  const flags = Array.from({ length: count }, (_, i) => {
    const x1 = i * step + 6;
    const x2 = (i + 1) * step - 6;
    const xm = (x1 + x2) / 2;
    const t1 = x1 / width;
    const t2 = x2 / width;
    const tm = xm / width;
    // Quadratic Bézier y(t) = 2*(1-t)*t*sag + 6
    const y1 = 6 + 2 * (1 - t1) * t1 * sag * 2;
    const y2 = 6 + 2 * (1 - t2) * t2 * sag * 2;
    const ym = 6 + 2 * (1 - tm) * tm * sag * 2 + flagH;
    const fill = FLAG_COLORS[i % FLAG_COLORS.length];
    return { x1, y1, x2, y2, xm, ym, fill, key: i };
  });

  return (
    <div className={`w-full overflow-hidden pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto block bunting-sway"
        preserveAspectRatio="none"
      >
        <path
          d={`M0 6 Q${width / 2} ${6 + sag * 2} ${width} 6`}
          fill="none"
          stroke="var(--jute)"
          strokeWidth="3.5"
        />
        {flags.map(f => (
          <polygon
            key={f.key}
            points={`${f.x1.toFixed(1)},${f.y1.toFixed(1)} ${f.x2.toFixed(1)},${f.y2.toFixed(1)} ${f.xm.toFixed(1)},${f.ym.toFixed(1)}`}
            fill={f.fill}
            stroke="var(--text)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        ))}
      </svg>
    </div>
  );
}

/** Twisted jute-rope horizontal rule with knots at the ends, spanning full container width. */
export function JuteRopeRule({ className = '' }: { className?: string }) {
  return (
    <div className={`relative w-full h-5 flex items-center ${className}`} aria-hidden="true">
      {/* Left knot */}
      <svg viewBox="0 0 24 22" className="w-6 h-5 shrink-0" fill="none">
        <ellipse cx="12" cy="11" rx="9" ry="7" fill="var(--jute)" stroke="var(--text)" strokeWidth="2" />
        <path d="M6 7 L17 15 M17 7 L6 15" stroke="var(--text)" strokeWidth="1.6" />
      </svg>
      {/* Full-width twisted rope */}
      <div
        className="flex-1 h-2 -mx-1 border-y border-ink/75"
        style={{
          backgroundColor: 'var(--jute)',
          backgroundImage:
            'repeating-linear-gradient(55deg, transparent 0px, transparent 6px, rgba(42,35,32,0.45) 6px, rgba(42,35,32,0.45) 8px)',
        }}
      />
      {/* Right knot */}
      <svg viewBox="0 0 24 22" className="w-6 h-5 shrink-0" fill="none">
        <ellipse cx="12" cy="11" rx="9" ry="7" fill="var(--jute)" stroke="var(--text)" strokeWidth="2" />
        <path d="M6 7 L17 15 M17 7 L6 15" stroke="var(--text)" strokeWidth="1.6" />
      </svg>
    </div>
  );
}

/** Scalloped red-and-cream marquee eave valance edge. */
export function ScallopedValance({
  className = '',
  count = 24,
  stripe = true,
}: {
  className?: string;
  count?: number;
  stripe?: boolean;
}) {
  const step = 48;
  const width = count * step;
  return (
    <div className={`w-full overflow-hidden leading-none pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg
        viewBox={`0 0 ${width} 24`}
        className="w-full h-4 sm:h-5 block"
        preserveAspectRatio="none"
      >
        {Array.from({ length: count }, (_, i) => {
          const x = i * step;
          const fill = stripe ? (i % 2 === 0 ? 'var(--accent)' : 'var(--surface)') : 'var(--accent)';
          return (
            <path
              key={i}
              d={`M${x} 0 H${x + step} V10 Q${x + step / 2} 25 ${x} 10 Z`}
              fill={fill}
              stroke="var(--text)"
              strokeWidth="1.8"
            />
          );
        })}
      </svg>
    </div>
  );
}

/** Mallet-struck tent peg & taut guy rope corner accent. */
export function TentPegCorner({
  flip = false,
  className = '',
}: {
  flip?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 88 56"
      className={`w-20 h-12 ${flip ? '-scale-x-100' : ''} ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Taut guy rope */}
      <path d="M2 6 L54 32" stroke="var(--jute)" strokeWidth="2.5" />
      <path d="M2 6 L54 32" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 4" />
      {/* Wooden peg driven into ground */}
      <path d="M62 18 L48 50 L54 52 L68 20 Z" fill="var(--jute)" />
      <path d="M56 17 L71 21" strokeWidth="2.5" />
      {/* Grass tufts */}
      <path d="M38 50 Q41 44 44 50 M58 50 Q62 43 66 50 M70 50 Q73 45 76 50" stroke="var(--lawn-stripe)" strokeWidth="2" />
    </svg>
  );
}

/** Tie-on kraft luggage tag with punched eyelet and jute twine loop — the recurring price & fact motif. */
export function KraftHireTag({
  eyebrow,
  value,
  sublabel,
  children,
  tilt = 'none',
  className = '',
}: {
  eyebrow?: string;
  value?: ReactNode;
  sublabel?: string;
  children?: ReactNode;
  tilt?: 'none' | 'left' | 'right';
  className?: string;
}) {
  const tiltClass =
    tilt === 'left' ? '-rotate-1' : tilt === 'right' ? 'rotate-1' : '';

  return (
    <div
      className={`hire-tag-swing relative bg-kraft border-2 border-ink rounded-sm px-4 pt-6 pb-4 shadow-[3px_3px_0_var(--text)] ${tiltClass} ${className}`}
    >
      {/* Jute twine loop & punched reinforcement ring */}
      <div
        className="absolute left-1/2 -top-3.5 -translate-x-1/2 flex flex-col items-center pointer-events-none"
        aria-hidden="true"
      >
        <span className="block w-0.5 h-3.5 bg-jute border-x border-ink/50" />
        <span className="flex items-center justify-center w-4 h-4 rounded-full bg-kraft-deep border-2 border-ink">
          <span className="w-1.5 h-1.5 rounded-full bg-bg border border-ink" />
        </span>
      </div>
      {eyebrow ? (
        <p className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-kraft-ink/80">
          {eyebrow}
        </p>
      ) : null}
      {value ? (
        <div className="font-woodtype tabular text-xl sm:text-2xl text-kraft-ink mt-0.5 leading-tight">
          {value}
        </div>
      ) : null}
      {sublabel ? (
        <p className="text-xs font-medium text-kraft-ink/85 mt-1">{sublabel}</p>
      ) : null}
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------------------------------------
 * Section edges & background decorations
 * Every edge is drawn from the fête itself: the South Downs skyline, a mown-grass fringe, a
 * festoon cable and a sagging tag rope. All are decorative (aria-hidden) and hidden in print.
 * ---------------------------------------------------------------------------------------------- */

/** Deterministic pseudo-random sequence so server and client renders match. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Rolling South Downs skyline used as a section transition: a far ridge, a near ridge with an
 * ink crest and a chalk track. `back`/`front` are CSS colours (usually the next band's tokens).
 */
export function DownsEdge({
  back = 'var(--lawn-stripe)',
  front = 'var(--lawn)',
  chalk = true,
  className = '',
}: {
  back?: string;
  front?: string;
  chalk?: boolean;
  className?: string;
}) {
  return (
    <div className={`downs-edge pointer-events-none select-none no-print ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1440 130" preserveAspectRatio="none" className="block w-full h-full">
        <path d="M0 130 V58 C150 22 330 14 520 40 S880 78 1060 40 S1330 6 1440 26 V130 Z" fill={back} />
        <path
          d="M0 58 C150 22 330 14 520 40 S880 78 1060 40 S1330 6 1440 26"
          fill="none"
          stroke="var(--text)"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
        {chalk ? (
          <path
            d="M1110 37 C1150 52 1180 50 1215 62 S1265 84 1300 96"
            fill="none"
            stroke="var(--stripe)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="10 7"
            vectorEffect="non-scaling-stroke"
            opacity="0.85"
          />
        ) : null}
        <path d="M0 131 V92 C120 70 260 62 420 80 S760 116 960 90 S1280 54 1440 72 V131 Z" fill={front} />
        <path
          d="M0 92 C120 70 260 62 420 80 S760 116 960 90 S1280 54 1440 72"
          fill="none"
          stroke="var(--text)"
          strokeWidth="2.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

/** Fringe of mown grass blades with ink outlines, used along the top of lawn bands. */
export function GrassFringe({
  className = '',
  fill = 'var(--lawn)',
  seed = 7,
}: {
  className?: string;
  fill?: string;
  seed?: number;
}) {
  const rand = seeded(seed);
  const width = 1200;
  const base = 26;
  let d = `M0 ${base + 4} L0 ${base - 6}`;
  let x = 0;
  while (x < width) {
    const w = 7 + rand() * 7;
    const h = 8 + rand() * 18;
    const lean = (rand() - 0.5) * 6;
    d += ` L${(x + w / 2 + lean).toFixed(1)} ${(base - h).toFixed(1)} L${(x + w).toFixed(1)} ${(base - 4 - rand() * 4).toFixed(1)}`;
    x += w;
  }
  d += ` L${width} ${base + 4} Z`;
  return (
    <div className={`pointer-events-none select-none no-print ${className}`} aria-hidden="true">
      <svg viewBox={`0 0 ${width} ${base + 4}`} preserveAspectRatio="none" className="block w-full h-full">
        <path d={d} fill={fill} stroke="var(--text)" strokeWidth="1.6" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}

/**
 * Sagging festoon cable with warm bulbs. In dark mode each bulb gets a radial glow
 * (driven by --bulb-glow-opacity) — the site's one permitted gradient.
 */
export function FestoonString({
  count = 18,
  sag = 26,
  className = '',
}: {
  count?: number;
  sag?: number;
  className?: string;
}) {
  const width = 1200;
  const height = sag + 34;
  const bulbs = Array.from({ length: count }, (_, i) => {
    const t = (i + 0.5) / count;
    return { x: t * width, y: 4 + 4 * sag * t * (1 - t) };
  });
  return (
    <div className={`pointer-events-none select-none no-print ${className}`} aria-hidden="true">
      <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" className="block w-full h-full overflow-visible">
        <defs>
          <radialGradient id="festoon-glow">
            <stop offset="0%" stopColor="var(--glow)" stopOpacity="0.85" />
            <stop offset="100%" stopColor="var(--glow)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          d={`M0 4 Q${width / 2} ${4 + sag * 2} ${width} 4`}
          fill="none"
          stroke="var(--text)"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
        {bulbs.map((b, i) => (
          <g key={i} className="festoon-bulb" style={{ animationDelay: `${(i % 5) * 0.6}s` }}>
            <circle cx={b.x} cy={b.y + 15} r="22" fill="url(#festoon-glow)" style={{ opacity: 'var(--bulb-glow-opacity)' }} />
            <rect x={b.x - 3} y={b.y} width="6" height="6" fill="var(--text)" />
            <ellipse cx={b.x} cy={b.y + 13} rx="5.5" ry="7.5" fill="var(--glow)" stroke="var(--text)" strokeWidth="1.6" />
          </g>
        ))}
      </svg>
    </div>
  );
}

/** A jute rope sagging between two knots, for hanging hire tags off. */
export function SaggingRope({ sag = 22, className = '' }: { sag?: number; className?: string }) {
  return (
    <div className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg viewBox={`0 0 1200 ${sag * 2 + 14}`} preserveAspectRatio="none" className="block w-full h-full overflow-visible">
        <path d={`M8 7 Q600 ${7 + sag * 4} 1192 7`} fill="none" stroke="var(--text)" strokeWidth="7" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        <path d={`M8 7 Q600 ${7 + sag * 4} 1192 7`} fill="none" stroke="var(--jute)" strokeWidth="4.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        <path d={`M8 7 Q600 ${7 + sag * 4} 1192 7`} fill="none" stroke="var(--text)" strokeOpacity="0.45" strokeWidth="4.5" strokeDasharray="2 5" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}

/** Daisies and clover scattered across a lawn band. Positioned as percentages of the band. */
export function LawnDaisies({ count = 22, seed = 11, className = '' }: { count?: number; seed?: number; className?: string }) {
  const rand = seeded(seed);
  // Keep flowers in the side gutters and along the foot of the band so they never sit under copy.
  const flowers = Array.from({ length: count }, (_, i) => {
    const gutter = i % 3 !== 2;
    const side = rand() < 0.5;
    const left = gutter ? (side ? rand() * 6 : 94 + rand() * 5) : rand() * 98;
    const top = gutter ? rand() * 96 : 94 + rand() * 4;
    return { left, top, i };
  }).map(({ left, top, i }) => ({
    left,
    top,
    size: 10 + rand() * 12,
    rotate: rand() * 90,
    clover: i % 4 === 3,
  }));
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none select-none no-print ${className}`} aria-hidden="true">
      {flowers.map((f, i) => (
        <svg
          key={i}
          viewBox="-12 -12 24 24"
          className="absolute"
          style={{ left: `${f.left}%`, top: `${f.top}%`, width: f.size, height: f.size, transform: `rotate(${f.rotate}deg)` }}
        >
          {f.clover ? (
            <g fill="var(--lawn-stripe)" stroke="var(--text)" strokeOpacity="0.5" strokeWidth="1.2">
              <circle cx="0" cy="-5" r="4.5" />
              <circle cx="-4.6" cy="2.6" r="4.5" />
              <circle cx="4.6" cy="2.6" r="4.5" />
            </g>
          ) : (
            <g className="lawn-daisy">
              {Array.from({ length: 8 }, (_, p) => (
                <ellipse key={p} cx="0" cy="-6" rx="2.6" ry="5" transform={`rotate(${p * 45})`} fill="var(--daisy)" />
              ))}
              <circle r="3" fill="var(--mustard)" />
            </g>
          )}
        </svg>
      ))}
    </div>
  );
}

/**
 * Ordnance-survey style contour lines around two Downs summits, drawn behind map-like sections
 * (delivery zones). Stroke uses --line so it stays quiet in both modes.
 */
export function ContourLines({ className = '' }: { className?: string }) {
  const summits = [
    { cx: 260, cy: 180, levels: 7, base: 26, step: 30, phase: 0.4 },
    { cx: 1180, cy: 520, levels: 9, base: 22, step: 32, phase: 1.7 },
  ];
  const paths: string[] = [];
  for (const s of summits) {
    for (let l = 0; l < s.levels; l++) {
      const r0 = s.base + l * s.step;
      const pts: string[] = [];
      for (let a = 0; a <= 72; a++) {
        const t = (a / 72) * Math.PI * 2;
        const r = r0 * (1 + 0.11 * Math.sin(3 * t + s.phase + l * 0.25) + 0.06 * Math.sin(5 * t - l * 0.4));
        pts.push(`${(s.cx + r * 1.35 * Math.cos(t)).toFixed(1)},${(s.cy + r * Math.sin(t)).toFixed(1)}`);
      }
      paths.push(`M${pts.join(' L')} Z`);
    }
  }
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none select-none no-print ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1440 720" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
        <g fill="none" stroke="var(--contour)" strokeWidth="1.4">
          {paths.map((d, i) => (
            <path key={i} d={d} strokeWidth={i % 4 === 0 ? 2.2 : 1.2} />
          ))}
        </g>
      </svg>
    </div>
  );
}
