/** Furniture package pricing model: scales per 10 guests (rounded up) or a flat hire fee. */
export type FurniturePricing =
  | { unit: 'per-10-guests'; amountGbp: number }
  | { unit: 'flat'; amountGbp: number };

export type FurnitureAvailability = 'available' | 'limited' | 'unavailable';

export interface FurniturePackage {
  /** Stable, URL-safe unique identifier. */
  id: string;
  /** Public package name. */
  name: string;
  /** Short description of the mood and best use for this package. */
  summary: string;
  /** Package pricing rule in GBP including VAT. */
  pricing: FurniturePricing;
  /** Minimum recommended guest count for this package. */
  minGuests: number;
  /** Maximum recommended guest count for this package. */
  maxGuests: number;
  /** Included items (listed per 10 guests for per-10-guests packages). */
  contents: string[];
  /** Marquee IDs from content/marquees.ts that pair naturally with this package. */
  pairsWith: string[];
  /** Current stock availability. */
  availability: FurnitureAvailability;
}

export const furniturePackages: FurniturePackage[] = [
  {
    id: 'harvest-trestle',
    name: 'Harvest Trestle',
    summary: 'Long rustic trestle runs with pine benches and jute runners for feasting-style suppers.',
    pricing: { unit: 'per-10-guests', amountGbp: 68 },
    minGuests: 20,
    maxGuests: 220,
    contents: ['2 rustic 6 ft trestle tables', '2 folding pine benches', 'Jute table runner'],
    pairsWith: ['village-green-6x9', 'fete-9x12', 'jubilee-9x18', 'grand-canvas-12x24'],
    availability: 'available',
  },
  {
    id: 'garden-party-rounds',
    name: 'Garden Party Rounds',
    summary: 'Crisp ivory-clothed 5 ft round tables with white folding garden chairs for seated dinners.',
    pricing: { unit: 'per-10-guests', amountGbp: 85 },
    minGuests: 30,
    maxGuests: 220,
    contents: ['1 5 ft round table', '10 white folding garden chairs', 'Ivory linen cloth'],
    pairsWith: ['fete-9x12', 'jubilee-9x18', 'grand-canvas-12x24'],
    availability: 'available',
  },
  {
    id: 'ceilidh-floor',
    name: 'Ceilidh Floor',
    summary: 'A 4 × 4 m oak-effect dancefloor flanked by poseur tables and hay-bale perches.',
    pricing: { unit: 'flat', amountGbp: 640 },
    minGuests: 40,
    maxGuests: 220,
    contents: ['4 × 4 m oak-effect dancefloor', '4 poseur tables', '8 hay-bale seats'],
    pairsWith: ['fete-9x12', 'jute-sail-10x15', 'jubilee-9x18', 'grand-canvas-12x24'],
    availability: 'available',
  },
  {
    id: 'hay-and-lounge',
    name: 'Hay & Lounge Snug',
    summary: 'A relaxed corner of chesterfield sofas, wool rugs, hay bales and lantern side tables.',
    pricing: { unit: 'flat', amountGbp: 420 },
    minGuests: 10,
    maxGuests: 120,
    contents: [
      '2 leather chesterfield sofas',
      '3 wool rugs',
      '6 hay-bale seats',
      '2 lantern side tables',
    ],
    pairsWith: ['pagoda-5x5', 'village-green-6x9', 'jute-sail-10x15'],
    availability: 'available',
  },
];
