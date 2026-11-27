export type ExtraAvailability = 'available' | 'limited' | 'unavailable';

export interface Extra {
  /** Stable, URL-safe unique identifier. */
  id: string;
  /** Public item name. */
  name: string;
  /** Pricing unit label shown on the kraft tag (e.g. "per 20 m run"). */
  unit: string;
  /** Unit price in GBP including VAT. */
  priceGbp: number;
  /** Current stock availability. */
  availability: ExtraAvailability;
}

export const extras: Extra[] = [
  {
    id: 'festoon-20m',
    name: 'Warm festoon lights',
    unit: 'per 20 m run',
    priceGbp: 95,
    availability: 'available',
  },
  {
    id: 'jute-bunting-50m',
    name: 'Jute & cotton bunting',
    unit: 'per 50 m',
    priceGbp: 45,
    availability: 'available',
  },
  {
    id: 'patio-heater',
    name: 'Patio gas heater',
    unit: 'each, gas included',
    priceGbp: 75,
    availability: 'available',
  },
  {
    id: 'wicker-chandelier',
    name: 'Wicker chandelier',
    unit: 'each',
    priceGbp: 55,
    availability: 'available',
  },
  {
    id: 'ballast-weights',
    name: 'Ballast weights for hard ground',
    unit: 'per marquee',
    priceGbp: 160,
    availability: 'available',
  },
];
