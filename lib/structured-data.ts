import { business } from '../content/business.ts';
import { deliveryZones } from '../content/delivery.ts';
import { furniturePackages } from '../content/furniture.ts';
import { hireOfficeHours } from '../content/hours.ts';
import { marquees } from '../content/marquees.ts';
import { absoluteUrl } from './paths.ts';

/** LocalBusiness schema.org JSON-LD derived from typed business, hours, zones and catalogue content. */
export function businessStructuredData() {
  const url = absoluteUrl('/');
  const areaServed = Array.from(new Set([
    ...(business.serviceArea ? [business.serviceArea] : []),
    ...deliveryZones.flatMap(zone => zone.exampleTowns),
  ]));

  const openingHoursSpecification = hireOfficeHours
    .filter(entry => entry.opens && entry.closes)
    .map(entry => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${entry.day}`,
      opens: entry.opens,
      closes: entry.closes,
    }));

  const marqueeOffers = marquees.map(m => ({
    '@type': 'Offer',
    itemOffered: {
      '@type': 'Service',
      name: `${m.name} (${m.widthM} × ${m.lengthM} m marquee)`,
      description: `Hire weekend marquee for up to ${m.capacity.seated} seated or ${m.capacity.standing} standing guests. Includes ${m.includes.join(', ').toLowerCase()}.`,
    },
    price: m.priceGbp,
    priceCurrency: business.currency,
  }));

  const furnitureOffers = furniturePackages.map(pkg => ({
    '@type': 'Offer',
    itemOffered: {
      '@type': 'Service',
      name: `${pkg.name} furniture package`,
      description: pkg.summary,
    },
    price: pkg.pricing.amountGbp,
    priceCurrency: business.currency,
  }));

  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: business.name,
    description: business.metaDescription,
    email: business.email,
    ...(business.phone ? { telephone: business.phone } : {}),
    ...(url ? { url } : {}),
    ...(business.locality ? { location: { '@type': 'Place', name: business.locality } } : {}),
    ...(areaServed.length ? { areaServed } : {}),
    ...(openingHoursSpecification.length ? { openingHoursSpecification } : {}),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Marquee and party furniture hire',
      itemListElement: [...marqueeOffers, ...furnitureOffers],
    },
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
