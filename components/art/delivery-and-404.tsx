import { deliveryZones } from '../../content/delivery';
import { formatGbp } from '../../lib/estimate';

/**
 * Concentric hand-drawn delivery rings around the Sussex yard barn, with a hire lorry on a lane
 * and zone price tags pinned to each ring.
 */
export function DeliveryRingsArt({
  showPriceTags = true,
  className = '',
}: {
  showPriceTags?: boolean;
  className?: string;
}) {
  const rings = [
    { zone: deliveryZones[3], r: 196, fill: 'var(--bg)', tagX: 358, tagY: 48 },
    { zone: deliveryZones[2], r: 150, fill: 'var(--stripe)', tagX: 368, tagY: 132 },
    { zone: deliveryZones[1], r: 104, fill: 'var(--bg)', tagX: 358, tagY: 222 },
    { zone: deliveryZones[0], r: 58, fill: 'var(--kraft)', tagX: 336, tagY: 316 },
  ];

  return (
    <svg
      viewBox="0 0 512 420"
      className={`w-full h-auto block ${className}`}
      role="img"
      aria-label="Concentric delivery zones from our yard near Lewes: Zone A 0 to 10 miles, Zone B 10 to 25 miles, Zone C 25 to 40 miles, and Zone D 40 to 60 miles"
    >
      {/* Concentric hand-drawn rings */}
      {rings.map(({ zone, r, fill }) => (
        <g key={zone.id}>
          <circle
            cx="210"
            cy="210"
            r={r}
            fill={fill}
            stroke="var(--text)"
            strokeWidth="2.2"
            strokeDasharray={zone.id === 'zone-d' ? '8 5' : undefined}
          />
          <text
            x={210 - r + 14}
            y="204"
            fontSize="11"
            fontWeight="700"
            fill="var(--text)"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            {zone.toMiles} mi
          </text>
        </g>
      ))}

      {/* Winding Sussex lane across the rings */}
      <path
        d="M12 292 Q105 268 188 228 Q260 198 340 245 Q402 276 462 248"
        fill="none"
        stroke="var(--jute)"
        strokeWidth="9"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M12 292 Q105 268 188 228 Q260 198 340 245 Q402 276 462 248"
        fill="none"
        stroke="var(--text)"
        strokeWidth="1.5"
        strokeDasharray="5 5"
      />

      {/* Yard Barn at centre (near Lewes) */}
      <g transform="translate(184, 182)">
        <polygon points="26,2 50,18 2,18" fill="var(--accent)" stroke="var(--text)" strokeWidth="2" strokeLinejoin="round" />
        <rect x="6" y="18" width="40" height="24" fill="var(--surface)" stroke="var(--text)" strokeWidth="2" />
        <rect x="19" y="25" width="14" height="17" fill="var(--jute)" stroke="var(--text)" strokeWidth="1.8" />
        <path d="M19 25 L33 42 M33 25 L19 42" stroke="var(--text)" strokeWidth="1.2" />
      </g>
      <text
        x="210"
        y="240"
        textAnchor="middle"
        fontSize="11"
        fontWeight="800"
        fill="var(--text)"
        style={{ fontFamily: 'var(--font-sans)' }}
      >
        LEWES YARD
      </text>

      {/* Hire Lorry on the lane */}
      <g transform="translate(86, 250) rotate(-14)">
        <rect x="0" y="4" width="32" height="18" rx="1.5" fill="var(--surface)" stroke="var(--text)" strokeWidth="2" />
        <rect x="0" y="4" width="32" height="5" fill="var(--accent)" />
        <path d="M32 9 H42 L46 15 V22 H32 Z" fill="var(--accent)" stroke="var(--text)" strokeWidth="2" />
        <circle cx="9" cy="23" r="4" fill="var(--kraft)" stroke="var(--text)" strokeWidth="2" />
        <circle cx="38" cy="23" r="4" fill="var(--kraft)" stroke="var(--text)" strokeWidth="2" />
      </g>

      {/* Pinned kraft price tags for each ring */}
      {showPriceTags &&
        rings.map(({ zone, r, tagX, tagY }) => {
          const angle =
            zone.id === 'zone-d'
              ? -0.78
              : zone.id === 'zone-c'
                ? -0.45
                : zone.id === 'zone-b'
                  ? 0.08
                  : 0.72;
          const pinX = 210 + Math.cos(angle) * r;
          const pinY = 210 + Math.sin(angle) * r;
          return (
            <g key={`tag-${zone.id}`}>
              <line
                x1={pinX}
                y1={pinY}
                x2={tagX}
                y2={tagY + 22}
                stroke="var(--jute)"
                strokeWidth="2.2"
              />
              <circle cx={pinX} cy={pinY} r="4.5" fill="var(--accent)" stroke="var(--text)" strokeWidth="1.8" />
              <g transform={`translate(${tagX}, ${tagY})`}>
                <rect
                  x="0"
                  y="0"
                  width="132"
                  height="50"
                  rx="3"
                  fill="var(--kraft)"
                  stroke="var(--text)"
                  strokeWidth="2"
                />
                <circle cx="11" cy="25" r="3.5" fill="var(--bg)" stroke="var(--text)" strokeWidth="1.5" />
                <text
                  x="23"
                  y="19"
                  fontSize="10"
                  fontWeight="800"
                  fill="var(--kraft-ink)"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  {zone.label.toUpperCase()} · {zone.fromMiles}–{zone.toMiles} mi
                </text>
                <text
                  x="23"
                  y="39"
                  fontSize="16"
                  fill="var(--kraft-ink)"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {formatGbp(zone.returnDeliveryGbp)}
                </text>
              </g>
            </g>
          );
        })}
    </svg>
  );
}

/**
 * 404 art: "Blown off the green" — a lone pagoda tumbling over the South Downs with its pegs
 * left in the lawn and a startled sheep.
 */
export function BlownOffTheGreenArt({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 760 320"
      className={`w-full h-auto block ${className}`}
      role="img"
      aria-label="A red-and-cream striped pagoda tent tumbling across the South Downs in the wind, leaving its wooden tent pegs in the lawn beside a startled sheep"
    >
      {/* Sky */}
      <rect x="0" y="0" width="760" height="230" fill="var(--sky-top)" />
      {/* Rolling South Downs */}
      <path d="M0 215 Q190 145 390 198 Q570 155 760 185 L760 250 L0 250 Z" fill="var(--hill-far)" stroke="var(--text)" strokeWidth="2" />
      <path d="M0 232 Q240 195 480 228 Q620 205 760 220 L760 320 L0 320 Z" fill="var(--lawn)" stroke="var(--text)" strokeWidth="2" />
      {/* Lawn stripes */}
      <polygon points="40,235 160,235 130,320 0,320" fill="var(--lawn-stripe)" />
      <polygon points="310,235 430,235 445,320 315,320" fill="var(--lawn-stripe)" />
      <polygon points="580,235 700,235 745,320 620,320" fill="var(--lawn-stripe)" />

      {/* Wind gusts */}
      <g fill="none" stroke="var(--text)" strokeWidth="2" strokeLinecap="round" opacity="0.55">
        <path d="M90 84 Q170 72 240 88 Q270 94 282 78 Q290 66 274 62" />
        <path d="M130 128 Q215 116 300 132" />
        <path d="M210 170 Q280 162 345 174" />
      </g>

      {/* Tumbling pagoda airborne on the right */}
      <g transform="translate(495, 110) rotate(26)">
        <line x1="0" y1="-64" x2="0" y2="-48" stroke="var(--text)" strokeWidth="2.5" />
        <path d="M0 -62 L18 -56 L0 -50 Z" fill="var(--mustard)" stroke="var(--text)" strokeWidth="1.8" />
        <path d="M0 -50 Q-14 -14 -72 4 H72 Q14 -14 0 -50 Z" fill="var(--surface)" stroke="var(--text)" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M0 -50 Q-6 -14 -34 4 H0 Z" fill="var(--accent)" />
        <path d="M0 -50 Q10 -14 40 4 H72 Q14 -14 0 -50 Z" fill="var(--accent)" />
        <rect x="-62" y="4" width="124" height="58" fill="var(--surface)" stroke="var(--text)" strokeWidth="2.2" />
        <rect x="-40" y="16" width="28" height="28" fill="var(--window-fill)" stroke="var(--text)" strokeWidth="2" />
        <rect x="12" y="16" width="28" height="28" fill="var(--window-fill)" stroke="var(--text)" strokeWidth="2" />
        {/* Trailing loose guy ropes */}
        <path d="M-70 4 Q-102 22 -124 8" fill="none" stroke="var(--jute)" strokeWidth="2.4" />
        <path d="M70 4 Q96 28 118 18" fill="none" stroke="var(--jute)" strokeWidth="2.4" />
      </g>

      {/* Pegs left behind in the lawn on the left */}
      {[120, 185, 255, 315].map((px, i) => (
        <g key={i} transform={`translate(${px}, 268)`}>
          <path d="M-3 -14 L3 -14 L1 8 L-1 8 Z" fill="var(--jute)" stroke="var(--text)" strokeWidth="1.8" />
          <path d="M0 -8 Q-12 -2 -18 4" fill="none" stroke="var(--jute)" strokeWidth="1.8" />
        </g>
      ))}

      {/* Startled Sussex sheep looking up at the flying tent */}
      <g transform="translate(212, 236)">
        {/* Legs */}
        <path d="M12 36 V54 M22 38 V54 M44 38 V54 M54 36 V54" stroke="var(--text)" strokeWidth="3.2" strokeLinecap="round" />
        {/* Woolly body */}
        <path
          d="M8 22 Q2 10 16 8 Q24 -2 40 4 Q56 -2 62 12 Q72 20 62 34 Q54 44 38 40 Q20 44 10 34 Q2 30 8 22 Z"
          fill="var(--surface)"
          stroke="var(--text)"
          strokeWidth="2.2"
        />
        {/* Black head tilted up */}
        <g transform="translate(64, 14) rotate(-22)">
          <ellipse cx="6" cy="4" rx="11" ry="8" fill="var(--text)" />
          <ellipse cx="-2" cy="-2" rx="5" ry="2.5" fill="var(--text)" />
          {/* Wide startled eye */}
          <circle cx="9" cy="2" r="3.2" fill="var(--surface)" />
          <circle cx="10" cy="1.5" r="1.4" fill="var(--text)" />
        </g>
        {/* Surprise marks */}
        <path d="M84 0 L92 -8 M88 8 L98 4" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/**
 * Top-down garden clearance diagram for "Will it fit my garden?" on /marquees/.
 */
export function GardenClearanceDiagram({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 270"
      className={`w-full h-auto block ${className}`}
      role="img"
      aria-label="Top-down marquee footprint showing the 2 to 3 metre clear guy-rope and peg zone required around every side"
    >
      <defs>
        <pattern id="clearance-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="10" stroke="var(--lawn-ink)" strokeWidth="1.6" opacity="0.45" />
        </pattern>
      </defs>
      {/* Lawn background */}
      <rect x="0" y="0" width="420" height="270" rx="6" fill="var(--lawn)" stroke="var(--text)" strokeWidth="2.2" />
      <rect x="52" y="0" width="52" height="270" fill="var(--lawn-stripe)" />
      <rect x="156" y="0" width="52" height="270" fill="var(--lawn-stripe)" />
      <rect x="260" y="0" width="52" height="270" fill="var(--lawn-stripe)" />
      <rect x="364" y="0" width="56" height="270" fill="var(--lawn-stripe)" />

      {/* Outer clearance rectangle */}
      <rect
        x="48"
        y="36"
        width="324"
        height="198"
        fill="url(#clearance-hatch)"
        stroke="var(--mustard)"
        strokeWidth="2.4"
        strokeDasharray="6 4"
      />

      {/* Inner marquee footprint */}
      <rect
        x="110"
        y="80"
        width="200"
        height="110"
        fill="var(--surface)"
        stroke="var(--text)"
        strokeWidth="2.4"
      />
      {/* Roof ridge lines */}
      <path d="M110 80 L158 135 L110 190 M310 80 L262 135 L310 190 M158 135 H262" stroke="var(--accent)" strokeWidth="2" />
      <circle cx="158" cy="135" r="4" fill="var(--jute)" stroke="var(--text)" strokeWidth="1.5" />
      <circle cx="262" cy="135" r="4" fill="var(--jute)" stroke="var(--text)" strokeWidth="1.5" />

      {/* Guy ropes to pegs */}
      <g stroke="var(--jute)" strokeWidth="1.8">
        <line x1="110" y1="80" x2="64" y2="50" />
        <line x1="210" y1="80" x2="210" y2="42" />
        <line x1="310" y1="80" x2="356" y2="50" />
        <line x1="110" y1="190" x2="64" y2="220" />
        <line x1="210" y1="190" x2="210" y2="228" />
        <line x1="310" y1="190" x2="356" y2="220" />
      </g>

      {/* Dimension arrow left */}
      <g stroke="var(--lawn-ink)" strokeWidth="2">
        <line x1="50" y1="135" x2="106" y2="135" />
        <path d="M56 130 L50 135 L56 140 M100 130 L106 135 L100 140" fill="none" />
      </g>
      <rect x="53" y="114" width="52" height="18" rx="2" fill="var(--kraft)" stroke="var(--text)" strokeWidth="1.4" />
      <text x="79" y="126" textAnchor="middle" fontSize="10" fontWeight="800" fill="var(--kraft-ink)">
        2–3 m
      </text>

      <text x="210" y="126" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--text)">
        MARQUEE FOOTPRINT
      </text>
      <text x="210" y="156" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--muted)">
        Pegs &amp; guy ropes sit in hatched border
      </text>
    </svg>
  );
}

/**
 * Top-down furniture package vignette for the /furniture/ trestle spread.
 */
export function PackageVignette({ packageId }: { packageId: string }) {
  return (
    <svg
      viewBox="0 0 260 150"
      className="w-full h-auto block"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="256" height="146" rx="4" fill="var(--stripe)" stroke="var(--text)" strokeWidth="2" />
      {packageId === 'harvest-trestle' && (
        <g stroke="var(--text)" strokeWidth="2">
          {/* Two 6ft trestle tables end-to-end */}
          <rect x="30" y="54" width="96" height="42" rx="2" fill="var(--kraft)" />
          <rect x="134" y="54" width="96" height="42" rx="2" fill="var(--kraft)" />
          {/* Jute runner */}
          <rect x="32" y="69" width="196" height="12" fill="var(--jute)" stroke="none" />
          {/* Pine benches */}
          <rect x="38" y="30" width="80" height="14" rx="2" fill="var(--surface)" />
          <rect x="142" y="30" width="80" height="14" rx="2" fill="var(--surface)" />
          <rect x="38" y="106" width="80" height="14" rx="2" fill="var(--surface)" />
          <rect x="142" y="106" width="80" height="14" rx="2" fill="var(--surface)" />
          {/* Jugs */}
          <circle cx="78" cy="75" r="5" fill="var(--surface)" />
          <circle cx="182" cy="75" r="5" fill="var(--bunting-blue)" />
        </g>
      )}
      {packageId === 'garden-party-rounds' && (
        <g stroke="var(--text)" strokeWidth="2">
          {/* Two 5ft round tables with folding chairs */}
          {[76, 184].map(cx => (
            <g key={cx}>
              {[0, 45, 90, 135, 180, 225, 270, 315].map(deg => {
                const rad = (deg * Math.PI) / 180;
                const x = cx + Math.cos(rad) * 42;
                const y = 75 + Math.sin(rad) * 42;
                return (
                  <rect
                    key={deg}
                    x={x - 6}
                    y={y - 6}
                    width="12"
                    height="12"
                    rx="2"
                    fill="var(--surface)"
                  />
                );
              })}
              <circle cx={cx} cy="75" r="30" fill="var(--surface)" />
              <circle cx={cx} cy="75" r="8" fill="var(--mustard)" />
            </g>
          ))}
        </g>
      )}
      {packageId === 'ceilidh-floor' && (
        <g stroke="var(--text)" strokeWidth="2">
          {/* 4x4m parquet dancefloor */}
          <rect x="74" y="20" width="112" height="110" fill="var(--kraft)" />
          <path d="M111 20 V130 M149 20 V130 M74 56 H186 M74 94 H186" stroke="var(--jute)" strokeWidth="1.6" />
          {/* Poseur tables */}
          <circle cx="38" cy="40" r="14" fill="var(--surface)" />
          <circle cx="222" cy="40" r="14" fill="var(--surface)" />
          {/* Hay bales */}
          <rect x="20" y="92" width="38" height="22" rx="2" fill="var(--mustard)" />
          <rect x="202" y="92" width="38" height="22" rx="2" fill="var(--mustard)" />
          <path d="M32 92 V114 M46 92 V114 M214 92 V114 M228 92 V114" strokeWidth="1.4" />
        </g>
      )}
      {packageId === 'hay-and-lounge' && (
        <g stroke="var(--text)" strokeWidth="2">
          {/* Wool rugs */}
          <rect x="34" y="26" width="192" height="98" rx="3" fill="var(--accent)" opacity="0.22" />
          <rect x="52" y="38" width="156" height="74" rx="2" fill="var(--bunting-blue)" opacity="0.25" />
          {/* Two chesterfield sofas */}
          <rect x="78" y="22" width="104" height="26" rx="6" fill="var(--jute)" />
          <rect x="78" y="102" width="104" height="26" rx="6" fill="var(--jute)" />
          {/* Hay bales & lantern side tables */}
          <rect x="24" y="56" width="24" height="38" rx="2" fill="var(--mustard)" />
          <rect x="212" y="56" width="24" height="38" rx="2" fill="var(--mustard)" />
          <circle cx="110" cy="75" r="10" fill="var(--glow)" />
          <circle cx="150" cy="75" r="10" fill="var(--surface)" />
        </g>
      )}
    </svg>
  );
}
