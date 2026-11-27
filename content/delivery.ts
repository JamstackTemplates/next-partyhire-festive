export interface DeliveryZone {
  /** Stable, URL-safe unique identifier. */
  id: string;
  /** Short zone label (e.g. "Zone A"). */
  label: string;
  /** Inclusive lower distance bound in miles from the yard near Lewes. */
  fromMiles: number;
  /** Upper distance bound in miles from the yard near Lewes. */
  toMiles: number;
  /** Single return charge covering drop-off and collection, in GBP including VAT. */
  returnDeliveryGbp: number;
  /** Representative towns within this delivery ring. */
  exampleTowns: string[];
}

export interface ServiceCharge {
  /** Stable, URL-safe unique identifier. */
  id: string;
  /** Service line item name. */
  name: string;
  /** Price in GBP including VAT (0 for included marquee build). */
  priceGbp: number;
  /** Unit label shown on the works ticket. */
  unit: string;
  /** Explanatory note for the works ticket. */
  note: string;
}

export const deliveryZones: DeliveryZone[] = [
  {
    id: 'zone-a',
    label: 'Zone A',
    fromMiles: 0,
    toMiles: 10,
    returnDeliveryGbp: 60,
    exampleTowns: ['Lewes', 'Newhaven', 'Ringmer', 'Seaford'],
  },
  {
    id: 'zone-b',
    label: 'Zone B',
    fromMiles: 10,
    toMiles: 25,
    returnDeliveryGbp: 120,
    exampleTowns: ['Brighton', 'Eastbourne', 'Haywards Heath', 'Uckfield'],
  },
  {
    id: 'zone-c',
    label: 'Zone C',
    fromMiles: 25,
    toMiles: 40,
    returnDeliveryGbp: 210,
    exampleTowns: ['Hastings', 'Worthing', 'Crawley', 'East Grinstead'],
  },
  {
    id: 'zone-d',
    label: 'Zone D',
    fromMiles: 40,
    toMiles: 60,
    returnDeliveryGbp: 320,
    exampleTowns: ['Chichester', 'Tunbridge Wells', 'Horsham', 'Rye'],
  },
];

export const BEYOND_ZONE_NOTE = 'Beyond 60 miles: by enquiry';

export const serviceCharges: ServiceCharge[] = [
  {
    id: 'marquee-build',
    name: 'Marquee build & takedown',
    priceGbp: 0,
    unit: 'included',
    note: 'Always included in marquee prices',
  },
  {
    id: 'furniture-layout',
    name: 'Furniture layout',
    priceGbp: 40,
    unit: 'per 50 guests (round up)',
    note: 'Optional; otherwise we stack it at the door',
  },
  {
    id: 'sunday-collection',
    name: 'Sunday collection',
    priceGbp: 90,
    unit: 'per hire',
    note: 'For venues that need the lawn back early',
  },
  {
    id: 'long-carry',
    name: 'Long carry',
    priceGbp: 45,
    unit: 'per hire',
    note: 'Van parked 50–150 m from the build',
  },
];
