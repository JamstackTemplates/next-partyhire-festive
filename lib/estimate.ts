import { deliveryZones, serviceCharges, type DeliveryZone, type ServiceCharge } from '../content/delivery.ts';
import { extras, type Extra } from '../content/extras.ts';
import { furniturePackages, type FurniturePackage } from '../content/furniture.ts';
import { marquees, type Marquee } from '../content/marquees.ts';

export interface EstimateInput {
  marqueeId: string;
  packageId: string | 'none';
  guests: number;
  layoutMode?: 'seated' | 'standing';
  extraQuantities?: Record<string, number>;
  zoneId: string;
  includeLayout?: boolean;
  includeSundayCollection?: boolean;
  includeLongCarry?: boolean;
}

export interface EstimateLine {
  id: string;
  label: string;
  detail?: string;
  amountGbp: number;
}

export interface EstimateResult {
  lines: EstimateLine[];
  totalGbp: number;
  warnings: string[];
  availabilityFlag?: {
    status: 'limited' | 'waitlist';
    note: string;
  };
}

export interface EstimateCatalog {
  marquees: readonly Marquee[];
  furniturePackages: readonly FurniturePackage[];
  extras: readonly Extra[];
  deliveryZones: readonly DeliveryZone[];
  serviceCharges: readonly ServiceCharge[];
}

const defaultCatalog: EstimateCatalog = {
  marquees,
  furniturePackages,
  extras,
  deliveryZones,
  serviceCharges,
};

export function formatGbp(amount: number): string {
  return `£${amount.toLocaleString('en-GB', {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

export function packageCostGbp(pkg: FurniturePackage, guests: number): { amountGbp: number; units: number } {
  if (pkg.pricing.unit === 'flat') {
    return { amountGbp: pkg.pricing.amountGbp, units: 1 };
  }
  const units = Math.max(1, Math.ceil(guests / 10));
  return { amountGbp: units * pkg.pricing.amountGbp, units };
}

export function layoutCostGbp(guests: number, ratePer50Gbp: number): { amountGbp: number; units: number } {
  const units = Math.max(1, Math.ceil(guests / 50));
  return { amountGbp: units * ratePer50Gbp, units };
}

export function calculateHireEstimate(
  input: EstimateInput,
  catalog: EstimateCatalog = defaultCatalog,
): EstimateResult {
  const guests = Math.max(1, Math.round(input.guests));
  const layoutMode = input.layoutMode ?? 'seated';
  const lines: EstimateLine[] = [];
  const warnings: string[] = [];

  const marquee = catalog.marquees.find(m => m.id === input.marqueeId) ?? catalog.marquees[0];
  if (!marquee) throw new Error('estimate: no marquees available');

  lines.push({
    id: `marquee-${marquee.id}`,
    label: marquee.name,
    detail: `${marquee.widthM} × ${marquee.lengthM} m, hire weekend (build included)`,
    amountGbp: marquee.priceGbp,
  });

  const maxCap = layoutMode === 'seated' ? marquee.capacity.seated : marquee.capacity.standing;
  if (guests > maxCap) {
    warnings.push(
      `${guests} ${layoutMode} guests exceeds ${marquee.name}’s capacity (${maxCap} ${layoutMode}). Consider a larger marquee or standing layout.`,
    );
  }

  let availabilityFlag: EstimateResult['availabilityFlag'];
  if (marquee.availability === 'limited' || marquee.availability === 'waitlist') {
    const note = marquee.availabilityNote ?? `Currently ${marquee.availability}`;
    availabilityFlag = { status: marquee.availability, note };
    warnings.push(`${marquee.name} (${marquee.availability}): ${note}.`);
  }

  if (input.packageId && input.packageId !== 'none') {
    const pkg = catalog.furniturePackages.find(p => p.id === input.packageId);
    if (pkg) {
      const { amountGbp, units } = packageCostGbp(pkg, guests);
      const detail =
        pkg.pricing.unit === 'per-10-guests'
          ? `${units} × ${formatGbp(pkg.pricing.amountGbp)} (per 10 guests, rounded up)`
          : 'Flat package fee';
      lines.push({
        id: `package-${pkg.id}`,
        label: pkg.name,
        detail,
        amountGbp,
      });

      if (guests < pkg.minGuests || guests > pkg.maxGuests) {
        warnings.push(
          `${pkg.name} is sized for ${pkg.minGuests}–${pkg.maxGuests} guests (you entered ${guests}).`,
        );
      }
    }
  }

  if (input.extraQuantities) {
    for (const extra of catalog.extras) {
      const qty = Math.max(0, Math.floor(input.extraQuantities[extra.id] ?? 0));
      if (qty > 0) {
        lines.push({
          id: `extra-${extra.id}`,
          label: extra.name,
          detail: `${qty} × ${formatGbp(extra.priceGbp)} (${extra.unit})`,
          amountGbp: qty * extra.priceGbp,
        });
      }
    }
  }

  const zone = catalog.deliveryZones.find(z => z.id === input.zoneId) ?? catalog.deliveryZones[0];
  if (zone) {
    lines.push({
      id: `delivery-${zone.id}`,
      label: `Return delivery (${zone.label})`,
      detail: `${zone.fromMiles}–${zone.toMiles} miles from the hire yard`,
      amountGbp: zone.returnDeliveryGbp,
    });
  }

  if (input.includeLayout) {
    const layoutCharge = catalog.serviceCharges.find(c => c.id === 'furniture-layout');
    if (layoutCharge) {
      const { amountGbp, units } = layoutCostGbp(guests, layoutCharge.priceGbp);
      lines.push({
        id: 'service-furniture-layout',
        label: layoutCharge.name,
        detail: `${units} × ${formatGbp(layoutCharge.priceGbp)} (per 50 guests, rounded up)`,
        amountGbp,
      });
    }
  }

  if (input.includeSundayCollection) {
    const sunday = catalog.serviceCharges.find(c => c.id === 'sunday-collection');
    if (sunday) {
      lines.push({
        id: 'service-sunday-collection',
        label: sunday.name,
        detail: sunday.unit,
        amountGbp: sunday.priceGbp,
      });
    }
  }

  if (input.includeLongCarry) {
    const carry = catalog.serviceCharges.find(c => c.id === 'long-carry');
    if (carry) {
      lines.push({
        id: 'service-long-carry',
        label: carry.name,
        detail: carry.unit,
        amountGbp: carry.priceGbp,
      });
    }
  }

  const totalGbp = lines.reduce((sum, line) => sum + line.amountGbp, 0);
  return { lines, totalGbp, warnings, availabilityFlag };
}

export const WORKED_EXAMPLE_INPUT: EstimateInput = {
  marqueeId: 'fete-9x12',
  packageId: 'harvest-trestle',
  guests: 80,
  layoutMode: 'seated',
  zoneId: 'zone-b',
  includeLayout: true,
  includeSundayCollection: false,
  includeLongCarry: false,
};
