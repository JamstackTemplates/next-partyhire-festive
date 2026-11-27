import { deliveryZones, serviceCharges, type DeliveryZone, type ServiceCharge } from '../content/delivery.ts';
import { extras, type Extra } from '../content/extras.ts';
import { furniturePackages, type FurniturePackage } from '../content/furniture.ts';
import { marqueeAreaM2, marquees, type Marquee } from '../content/marquees.ts';

const URL_SAFE_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function assertUniqueUrlSafeIds(collectionName: string, items: readonly { id: string }[]): Set<string> {
  const seen = new Set<string>();
  for (const item of items) {
    if (!item.id || !URL_SAFE_ID.test(item.id)) {
      throw new Error(`${collectionName} [${item.id || '(empty)'}]: id must be non-empty and URL-safe lowercase kebab-case`);
    }
    if (seen.has(item.id)) {
      throw new Error(`${collectionName} [${item.id}]: duplicate id`);
    }
    seen.add(item.id);
  }
  return seen;
}

export function validateMarquees(items: readonly Marquee[] = marquees): void {
  assertUniqueUrlSafeIds('marquees', items);
  for (const m of items) {
    if (!m.name.trim()) throw new Error(`marquees [${m.id}]: name is required`);
    if (!(m.widthM > 0) || !(m.lengthM > 0)) {
      throw new Error(`marquees [${m.id}]: widthM and lengthM must be positive`);
    }
    if (!(m.priceGbp > 0)) {
      throw new Error(`marquees [${m.id}]: priceGbp must be positive`);
    }
    if (!(m.buildHours > 0) || !(m.clearanceM > 0)) {
      throw new Error(`marquees [${m.id}]: buildHours and clearanceM must be positive`);
    }
    if (!(m.capacity.seated > 0) || !(m.capacity.standing > 0)) {
      throw new Error(`marquees [${m.id}]: seated and standing capacities must be positive`);
    }
    if (!(m.capacity.seated < m.capacity.standing)) {
      throw new Error(`marquees [${m.id}]: seated capacity (${m.capacity.seated}) must be less than standing (${m.capacity.standing})`);
    }
    const maxSeatedByArea = marqueeAreaM2(m) / 1.2;
    if (m.capacity.seated > maxSeatedByArea) {
      throw new Error(
        `marquees [${m.id}]: seated capacity (${m.capacity.seated}) exceeds derived area ÷ 1.2 (${maxSeatedByArea.toFixed(1)})`,
      );
    }
    if (!m.includes.length || m.includes.some(line => !line.trim())) {
      throw new Error(`marquees [${m.id}]: includes must contain non-empty items`);
    }
    if ((m.availability === 'limited' || m.availability === 'waitlist') && !m.availabilityNote?.trim()) {
      throw new Error(`marquees [${m.id}]: availabilityNote is required when availability is "${m.availability}"`);
    }
  }
}

export function validateFurniturePackages(
  items: readonly FurniturePackage[] = furniturePackages,
  knownMarquees: readonly Marquee[] = marquees,
): void {
  assertUniqueUrlSafeIds('furniturePackages', items);
  const marqueeIds = new Set(knownMarquees.map(m => m.id));
  for (const pkg of items) {
    if (!pkg.name.trim()) throw new Error(`furniturePackages [${pkg.id}]: name is required`);
    if (!pkg.summary.trim()) throw new Error(`furniturePackages [${pkg.id}]: summary is required`);
    if (!(pkg.pricing.amountGbp > 0)) {
      throw new Error(`furniturePackages [${pkg.id}]: pricing.amountGbp must be positive`);
    }
    if (!(pkg.minGuests > 0) || pkg.minGuests > pkg.maxGuests) {
      throw new Error(`furniturePackages [${pkg.id}]: minGuests (${pkg.minGuests}) must be positive and <= maxGuests (${pkg.maxGuests})`);
    }
    if (!pkg.contents.length || pkg.contents.some(line => !line.trim())) {
      throw new Error(`furniturePackages [${pkg.id}]: contents must contain non-empty items`);
    }
    if (!pkg.pairsWith.length) {
      throw new Error(`furniturePackages [${pkg.id}]: pairsWith must list at least one marquee ID`);
    }
    for (const marqueeId of pkg.pairsWith) {
      if (!marqueeIds.has(marqueeId)) {
        throw new Error(`furniturePackages [${pkg.id}]: pairsWith references unknown marquee "${marqueeId}"`);
      }
    }
  }
}

export function validateExtras(items: readonly Extra[] = extras): void {
  assertUniqueUrlSafeIds('extras', items);
  for (const item of items) {
    if (!item.name.trim()) throw new Error(`extras [${item.id}]: name is required`);
    if (!item.unit.trim()) throw new Error(`extras [${item.id}]: unit is required`);
    if (!(item.priceGbp > 0)) throw new Error(`extras [${item.id}]: priceGbp must be positive`);
  }
}

export function validateDelivery(
  zones: readonly DeliveryZone[] = deliveryZones,
  charges: readonly ServiceCharge[] = serviceCharges,
): void {
  assertUniqueUrlSafeIds('deliveryZones', zones);
  if (!zones.length) throw new Error('deliveryZones: at least one zone is required');
  let expectedFrom = 0;
  for (const zone of zones) {
    if (!zone.label.trim()) throw new Error(`deliveryZones [${zone.id}]: label is required`);
    if (zone.fromMiles !== expectedFrom) {
      throw new Error(`deliveryZones [${zone.id}]: expected fromMiles=${expectedFrom}, got ${zone.fromMiles}`);
    }
    if (!(zone.toMiles > zone.fromMiles)) {
      throw new Error(`deliveryZones [${zone.id}]: toMiles (${zone.toMiles}) must exceed fromMiles (${zone.fromMiles})`);
    }
    if (!(zone.returnDeliveryGbp > 0)) {
      throw new Error(`deliveryZones [${zone.id}]: returnDeliveryGbp must be positive`);
    }
    if (!zone.exampleTowns.length || zone.exampleTowns.some(t => !t.trim())) {
      throw new Error(`deliveryZones [${zone.id}]: exampleTowns must be non-empty`);
    }
    expectedFrom = zone.toMiles;
  }
  if (expectedFrom !== 60) {
    throw new Error(`deliveryZones [${zones[zones.length - 1].id}]: zones must end at 60 miles, got ${expectedFrom}`);
  }

  assertUniqueUrlSafeIds('serviceCharges', charges);
  for (const charge of charges) {
    if (!charge.name.trim()) throw new Error(`serviceCharges [${charge.id}]: name is required`);
    if (!charge.unit.trim()) throw new Error(`serviceCharges [${charge.id}]: unit is required`);
    if (!charge.note.trim()) throw new Error(`serviceCharges [${charge.id}]: note is required`);
    if (charge.id === 'marquee-build') {
      if (charge.priceGbp !== 0) {
        throw new Error(`serviceCharges [${charge.id}]: included marquee build must be £0`);
      }
    } else if (!(charge.priceGbp > 0)) {
      throw new Error(`serviceCharges [${charge.id}]: priceGbp must be positive`);
    }
  }
}

export function validateAllContent(): void {
  validateMarquees();
  validateFurniturePackages();
  validateExtras();
  validateDelivery();
}
