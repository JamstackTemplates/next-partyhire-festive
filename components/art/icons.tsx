import type { SVGProps } from 'react';
import type { MarqueeStyle } from '../../content/marquees';

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: '0 0 24 24',
  width: 24,
  height: 24,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

export function TapeMeasureIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="10" cy="12" r="7" fill="var(--mustard)" />
      <circle cx="10" cy="12" r="2.5" fill="var(--surface)" />
      <path d="M10 19h11v-3h-4" />
      <path d="M18 19v-1.5M15 19v-1.5" />
    </svg>
  );
}

export function LorryIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="2" y="6" width="13" height="10" rx="1" fill="var(--surface)" />
      <path d="M15 9h4.5L22 12.5V16h-7V9Z" fill="var(--accent)" />
      <circle cx="6.5" cy="17.5" r="2" fill="var(--kraft)" />
      <circle cx="18" cy="17.5" r="2" fill="var(--kraft)" />
      <path d="M5 10h7" />
    </svg>
  );
}

export function MalletIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="4" y="4" width="14" height="6" rx="1.5" fill="var(--jute)" />
      <path d="M11 10v11" strokeWidth="2.5" />
      <path d="M8 4v6M14 4v6" />
    </svg>
  );
}

export function FoldingChairIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6 4h11l-1 7H7L6 4Z" fill="var(--surface)" />
      <path d="M5 12h14" strokeWidth="2.4" />
      <path d="M7 12l-2 9M17 12l2 9M6.5 16.5h11" />
    </svg>
  );
}

export function GuestFigureIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="6" r="3" fill="var(--kraft)" />
      <path d="M7 20v-6a5 5 0 0 1 10 0v6" fill="var(--bunting-blue)" />
      <path d="M9.5 14v6M14.5 14v6" />
    </svg>
  );
}

export function FestoonBulbIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M2 5c5 3 15 3 20 0" />
      <path d="M12 6.5V9" />
      <rect x="9.5" y="9" width="5" height="2.5" fill="var(--jute)" />
      <circle cx="12" cy="15.5" r="4.5" fill="var(--glow)" />
      <path d="M12 13.5v2" />
    </svg>
  );
}

export function TentPegIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M16 4l-6 16" strokeWidth="2.4" />
      <path d="M13 5h5" strokeWidth="2.4" />
      <path d="M14 9L4 17" strokeDasharray="2 2" />
      <path d="M3 20h18" />
    </svg>
  );
}

export function HayBaleIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="7" width="18" height="11" rx="1.5" fill="var(--mustard)" />
      <path d="M8 7v11M16 7v11" />
      <path d="M5 10h2M11 14h2M18 11h1.5" />
    </svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" fill="var(--surface)" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  );
}

export function MarqueeSilhouette({ style, className }: { style: MarqueeStyle; className?: string }) {
  return (
    <svg
      viewBox="0 0 140 68"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Lawn ground line */}
      <path d="M8 62 H132" stroke="var(--lawn)" strokeWidth="2.5" />

      {style === 'pagoda' && (
        <>
          <line x1="70" y1="8" x2="70" y2="16" />
          <path d="M70 9 L81 12 L70 15 Z" fill="var(--mustard)" />
          <path d="M70 14 Q65 28 36 36 H104 Q75 28 70 14 Z" fill="var(--surface)" />
          <path d="M70 14 Q68 28 53 36 H70 Z" fill="var(--accent)" />
          <path d="M70 14 Q73 28 88 36 H104 Q75 28 70 14 Z" fill="var(--accent)" opacity="0.9" />
          <rect x="38" y="36" width="64" height="26" fill="var(--surface)" />
          <rect x="55" y="42" width="12" height="12" fill="var(--window-fill)" />
          <rect x="73" y="42" width="12" height="12" fill="var(--window-fill)" />
          <path d="M36 36 L22 62 M104 36 L118 62" strokeDasharray="3 3" />
        </>
      )}

      {style === 'pole' && (
        <>
          <line x1="48" y1="10" x2="48" y2="20" />
          <path d="M48 11 L57 13.5 L48 16 Z" fill="var(--accent)" />
          <line x1="92" y1="10" x2="92" y2="20" />
          <path d="M92 11 L101 13.5 L92 16 Z" fill="var(--mustard)" />
          <path d="M22 36 Q40 31 48 18 Q70 25 92 18 Q100 31 118 36 Z" fill="var(--surface)" />
          <path d="M48 18 Q59 23 70 23 V36 H36 Q42 30 48 18 Z" fill="var(--accent)" />
          <path d="M92 18 Q100 31 118 36 H96 V22 Z" fill="var(--accent)" />
          <path d="M22 36 Q40 31 48 18 Q70 25 92 18 Q100 31 118 36 Z" fill="none" />
          <rect x="24" y="36" width="92" height="26" fill="var(--surface)" />
          <rect x="36" y="42" width="14" height="12" fill="var(--window-fill)" />
          <rect x="63" y="42" width="14" height="12" fill="var(--window-fill)" />
          <rect x="90" y="42" width="14" height="12" fill="var(--window-fill)" />
          <path d="M22 36 L10 62 M118 36 L130 62" strokeDasharray="3 3" />
        </>
      )}

      {style === 'stretch' && (
        <>
          <path
            d="M16 42 Q38 18 56 26 Q78 36 96 20 Q114 34 126 42 Q108 48 92 44 Q68 50 48 43 Q30 48 16 42 Z"
            fill="var(--kraft)"
          />
          <path d="M56 26 V62 M96 20 V62" stroke="var(--jute)" strokeWidth="2.5" />
          <path d="M16 42 L10 62 M126 42 L132 62 M40 44 L36 62 M106 46 L112 62" strokeDasharray="3 3" />
        </>
      )}

      {style === 'frame' && (
        <>
          <path d="M18 34 L70 16 L122 34 Z" fill="var(--surface)" />
          <path d="M35 28 L70 16 L70 34 L35 34 Z" fill="var(--accent)" />
          <path d="M88 22 L106 28 L106 34 L88 34 Z" fill="var(--accent)" />
          <path d="M18 34 L70 16 L122 34 Z" fill="none" />
          <rect x="20" y="34" width="100" height="28" fill="var(--surface)" />
          <rect x="30" y="40" width="14" height="14" fill="var(--window-fill)" />
          <rect x="52" y="40" width="14" height="14" fill="var(--window-fill)" />
          <rect x="74" y="40" width="14" height="14" fill="var(--window-fill)" />
          <rect x="96" y="40" width="14" height="14" fill="var(--window-fill)" />
        </>
      )}
    </svg>
  );
}
