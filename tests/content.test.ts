import assert from 'node:assert/strict';
import { test } from 'node:test';
import { business, headline } from '../content/business.ts';
import { deliveryZones, serviceCharges } from '../content/delivery.ts';
import { extras } from '../content/extras.ts';
import { furniturePackages } from '../content/furniture.ts';
import { hireOfficeHours } from '../content/hours.ts';
import { marquees } from '../content/marquees.ts';
import { calculateHireEstimate } from '../lib/estimate.ts';
import { businessStructuredData, jsonLd } from '../lib/structured-data.ts';
import {
  validateAllContent,
  validateDelivery,
  validateExtras,
  validateFurniturePackages,
  validateMarquees,
} from '../lib/validation.ts';

test('business content has actionable required fields', () => {
  assert.ok(headline.trim(), 'homepage headline: required');
  for (const key of ['name', 'introduction', 'metaDescription', 'email'] as const) {
    assert.ok(business[key].trim(), `business.${key}: required`);
  }
  assert.match(business.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'business.email: valid public email required');
  assert.ok(business.enquiries.title.trim(), 'business.enquiries.title: required');
  assert.ok(business.enquiries.introduction.trim(), 'business.enquiries.introduction: required');
  assert.ok(business.enquiries.usefulToInclude.length >= 4, 'business.enquiries.usefulToInclude: include message guidance');
  for (const tip of business.enquiries.usefulToInclude) {
    assert.ok(tip.trim(), 'business.enquiries.usefulToInclude: empty tip');
  }
});

test('all typed content collections pass validation', () => {
  assert.doesNotThrow(() => validateAllContent());
});

test('content validation reports item-specific failures for invalid marquees, packages, extras and zones', () => {
  assert.throws(
    () => validateMarquees([{ ...marquees[0], id: 'Bad ID!' }]),
    /Bad ID!/,
  );
  assert.throws(
    () => validateMarquees([marquees[0], { ...marquees[1], id: marquees[0].id }]),
    new RegExp(marquees[0].id),
  );
  assert.throws(
    () => validateMarquees([{ ...marquees[0], capacity: { seated: 30, standing: 20 } }]),
    new RegExp(marquees[0].id),
  );
  assert.throws(
    () => validateMarquees([{ ...marquees[0], capacity: { seated: 25, standing: 40 } }]),
    new RegExp(marquees[0].id),
  );
  assert.throws(
    () => validateMarquees([{ ...marquees[0], availability: 'limited', availabilityNote: '' }]),
    new RegExp(marquees[0].id),
  );
  assert.throws(
    () => validateFurniturePackages([{ ...furniturePackages[0], pairsWith: ['missing-tent'] }], marquees),
    new RegExp(furniturePackages[0].id),
  );
  assert.throws(
    () => validateFurniturePackages([{ ...furniturePackages[0], minGuests: 250, maxGuests: 100 }], marquees),
    new RegExp(furniturePackages[0].id),
  );
  assert.throws(
    () => validateExtras([{ ...extras[0], priceGbp: 0 }]),
    new RegExp(extras[0].id),
  );
  assert.throws(
    () => validateDelivery(
      [
        deliveryZones[0],
        { ...deliveryZones[1], fromMiles: 12 },
        deliveryZones[2],
        deliveryZones[3],
      ],
      serviceCharges,
    ),
    new RegExp(deliveryZones[1].id),
  );
  assert.throws(
    () => validateDelivery(deliveryZones, serviceCharges.map(c => c.id === 'long-carry' ? { ...c, priceGbp: 0 } : c)),
    /long-carry/,
  );
});

test('owner edit: marking grand-canvas-12x24 available without a note passes validation and clears estimator flag', () => {
  const editedMarquees = marquees.map(m =>
    m.id === 'grand-canvas-12x24'
      ? { ...m, availability: 'available' as const, availabilityNote: undefined }
      : m,
  );
  assert.doesNotThrow(() => validateMarquees(editedMarquees));
  const estimate = calculateHireEstimate(
    {
      marqueeId: 'grand-canvas-12x24',
      packageId: 'harvest-trestle',
      guests: 180,
      zoneId: 'zone-a',
    },
    {
      marquees: editedMarquees,
      furniturePackages,
      extras,
      deliveryZones,
      serviceCharges,
    },
  );
  assert.equal(estimate.availabilityFlag, undefined);
  assert.equal(estimate.warnings.length, 0);
});

test('LocalBusiness JSON-LD derives details, hours, areaServed and offer catalog and escapes <', () => {
  const data = businessStructuredData();
  assert.equal(data['@type'], 'LocalBusiness');
  assert.equal(data.name, business.name);
  assert.equal(data.email, business.email);
  assert.equal(data.telephone, business.phone || undefined);
  assert.equal(data.location?.name, business.locality || undefined);
  const openDays = hireOfficeHours.filter(h => h.opens && h.closes);
  assert.equal(data.openingHoursSpecification?.length, openDays.length || undefined);
  const areas = new Set([business.serviceArea, ...deliveryZones.flatMap(zone => zone.exampleTowns)].filter(Boolean));
  assert.deepEqual(data.areaServed, areas.size ? [...areas] : undefined);
  assert.equal(
    data.hasOfferCatalog.itemListElement.length,
    marquees.length + furniturePackages.length,
  );
  assert.ok(data.hasOfferCatalog.itemListElement.every(offer => offer.priceCurrency === 'GBP'));

  const dangerous = { name: '</script><script>alert(1)</script>', text: '< & >' };
  const encoded = jsonLd(dangerous);
  assert.ok(!encoded.includes('<'), 'JSON-LD must escape <');
  assert.deepEqual(JSON.parse(encoded), dangerous);
});
