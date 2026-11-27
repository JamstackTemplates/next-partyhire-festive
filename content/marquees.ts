/** Marquee construction style; determines silhouette illustration and guy-rope clearance. */
export type MarqueeStyle = 'pole' | 'pagoda' | 'stretch' | 'frame';

/** Seasonal availability status shown on pennants and in the estimator. */
export type MarqueeAvailability = 'available' | 'limited' | 'waitlist';

export interface Marquee {
  /** Stable, URL-safe unique identifier used for anchor links (/marquees/#<id>) and pairings. */
  id: string;
  /** Public marquee name shown on pennants, Lawn Plan and estimator. */
  name: string;
  /** Structural style of the tent. */
  style: MarqueeStyle;
  /** Internal width in metres. Area is derived as widthM * lengthM. */
  widthM: number;
  /** Internal length in metres. Area is derived as widthM * lengthM. */
  lengthM: number;
  /** Guest capacity for seated dinner and standing reception layouts. */
  capacity: {
    seated: number;
    standing: number;
  };
  /** Full hire-weekend price in GBP (Friday build to Monday takedown), including VAT. */
  priceGbp: number;
  /** Typical build duration in hours for our crew. */
  buildHours: number;
  /** Clear ground required beyond each side in metres for guy ropes and pegs. */
  clearanceM: number;
  /** Items and services included in the hire price. */
  includes: string[];
  /** Current seasonal availability; update each season. */
  availability: MarqueeAvailability;
  /** Required when availability is 'limited' or 'waitlist'; omit when 'available'. */
  availabilityNote?: string;
}

const STANDARD_WALLS_INCLUDES = [
  'Red-and-cream striped walls with window panels',
  'Coir matting floor',
  'Build, takedown and collection',
];

export const marquees: Marquee[] = [
  {
    id: 'pagoda-5x5',
    name: 'The Pagoda',
    style: 'pagoda',
    widthM: 5,
    lengthM: 5,
    capacity: { seated: 16, standing: 30 },
    priceGbp: 595,
    buildHours: 2,
    clearanceM: 2,
    includes: [...STANDARD_WALLS_INCLUDES, 'Can link to another pagoda'],
    availability: 'available',
  },
  {
    id: 'village-green-6x9',
    name: 'The Village Green',
    style: 'pole',
    widthM: 6,
    lengthM: 9,
    capacity: { seated: 40, standing: 65 },
    priceGbp: 1150,
    buildHours: 3,
    clearanceM: 3,
    includes: [...STANDARD_WALLS_INCLUDES],
    availability: 'available',
  },
  {
    id: 'fete-9x12',
    name: 'The Fête',
    style: 'pole',
    widthM: 9,
    lengthM: 12,
    capacity: { seated: 80, standing: 130 },
    priceGbp: 1980,
    buildHours: 4,
    clearanceM: 3,
    includes: [...STANDARD_WALLS_INCLUDES],
    availability: 'available',
  },
  {
    id: 'jute-sail-10x15',
    name: 'The Jute Sail',
    style: 'stretch',
    widthM: 10,
    lengthM: 15,
    capacity: { seated: 100, standing: 180 },
    priceGbp: 2200,
    buildHours: 4,
    clearanceM: 3,
    includes: [
      'Natural jute-coloured stretch canvas, no walls',
      'Coir matting floor',
      'Build, takedown and collection',
    ],
    availability: 'limited',
    availabilityNote: 'Two June weekends left in 2027',
  },
  {
    id: 'jubilee-9x18',
    name: 'The Jubilee',
    style: 'pole',
    widthM: 9,
    lengthM: 18,
    capacity: { seated: 120, standing: 200 },
    priceGbp: 2750,
    buildHours: 5,
    clearanceM: 3,
    includes: [...STANDARD_WALLS_INCLUDES],
    availability: 'available',
  },
  {
    id: 'grand-canvas-12x24',
    name: 'The Grand Canvas',
    style: 'frame',
    widthM: 12,
    lengthM: 24,
    capacity: { seated: 220, standing: 360 },
    priceGbp: 4600,
    buildHours: 8,
    clearanceM: 2,
    includes: [...STANDARD_WALLS_INCLUDES],
    availability: 'waitlist',
    availabilityNote: 'Waitlist for July and August 2027 Saturdays',
  },
];

/** Derived floor area in square metres (never stored redundantly). */
export function marqueeAreaM2(marquee: Pick<Marquee, 'widthM' | 'lengthM'>): number {
  return marquee.widthM * marquee.lengthM;
}

export const MARQUEE_STYLE_LABELS: Record<MarqueeStyle, string> = {
  pole: 'Traditional pole marquee',
  pagoda: 'High-peak pagoda',
  stretch: 'Open-sided stretch tent',
  frame: 'Clear-span frame marquee',
};
