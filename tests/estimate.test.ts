import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculateHireEstimate, WORKED_EXAMPLE_INPUT } from '../lib/estimate.ts';

test('worked example: The Fête + Harvest Trestle for 80 guests in Zone B with layout totals £2,724', () => {
  const result = calculateHireEstimate(WORKED_EXAMPLE_INPUT);
  assert.equal(result.totalGbp, 2724);
  assert.deepEqual(
    result.lines.map(l => l.amountGbp),
    [1980, 544, 120, 80],
  );
  assert.equal(result.warnings.length, 0);
});

test('per-10 and per-50 guest rounding rounds up at exact boundaries', () => {
  // 81 guests -> 9 * £68 = £612, 2 * £40 = £80
  const at81 = calculateHireEstimate({
    marqueeId: 'jubilee-9x18',
    packageId: 'harvest-trestle',
    guests: 81,
    zoneId: 'zone-b',
    includeLayout: true,
  });
  const pkgLine81 = at81.lines.find(l => l.id === 'package-harvest-trestle');
  const layoutLine81 = at81.lines.find(l => l.id === 'service-furniture-layout');
  assert.equal(pkgLine81?.amountGbp, 9 * 68);
  assert.equal(layoutLine81?.amountGbp, 2 * 40);

  // 50 guests -> 1 * £40 = £40; 51 guests -> 2 * £40 = £80
  const at50 = calculateHireEstimate({
    marqueeId: 'fete-9x12',
    packageId: 'harvest-trestle',
    guests: 50,
    zoneId: 'zone-a',
    includeLayout: true,
  });
  const at51 = calculateHireEstimate({
    marqueeId: 'fete-9x12',
    packageId: 'harvest-trestle',
    guests: 51,
    zoneId: 'zone-a',
    includeLayout: true,
  });
  assert.equal(at50.lines.find(l => l.id === 'service-furniture-layout')?.amountGbp, 40);
  assert.equal(at51.lines.find(l => l.id === 'service-furniture-layout')?.amountGbp, 80);
});

test('guest count over marquee capacity warns without changing the marquee price', () => {
  const underCap = calculateHireEstimate({
    marqueeId: 'pagoda-5x5',
    packageId: 'none',
    guests: 16,
    layoutMode: 'seated',
    zoneId: 'zone-a',
  });
  const overCap = calculateHireEstimate({
    marqueeId: 'pagoda-5x5',
    packageId: 'none',
    guests: 24,
    layoutMode: 'seated',
    zoneId: 'zone-a',
  });
  assert.equal(overCap.totalGbp, underCap.totalGbp);
  assert.ok(overCap.warnings.some(w => w.includes('exceeds The Pagoda')));
});

test('extras, optional charges and limited/waitlist availability flags work as expected', () => {
  const res = calculateHireEstimate({
    marqueeId: 'jute-sail-10x15',
    packageId: 'ceilidh-floor',
    guests: 90,
    zoneId: 'zone-c',
    extraQuantities: { 'festoon-20m': 2, 'jute-bunting-50m': 1 },
    includeSundayCollection: true,
    includeLongCarry: true,
  });
  // 2200 + 640 + (2*95) + 45 + 210 + 90 + 45 = 3420
  assert.equal(res.totalGbp, 3420);
  assert.equal(res.availabilityFlag?.status, 'limited');
  assert.ok(res.warnings.some(w => w.includes('Two June weekends left in 2027')));
});
