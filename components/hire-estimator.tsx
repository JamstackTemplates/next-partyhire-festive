'use client';

import { useEffect, useId, useState } from 'react';
import { business } from '../content/business';
import { deliveryZones } from '../content/delivery';
import { extras } from '../content/extras';
import { furniturePackages } from '../content/furniture';
import { marquees } from '../content/marquees';
import { calculateHireEstimate, formatGbp, WORKED_EXAMPLE_INPUT } from '../lib/estimate';
import { SiteLink } from './site-link';

/**
 * Chalkboard-style A-frame hire estimator (dark in both light and dark modes).
 * Static / no-JS view displays the worked example: "The Fête + Harvest Trestle for 80 guests in Zone B".
 */
export function HireEstimator() {
  const [hydrated, setHydrated] = useState(false);
  const [marqueeId, setMarqueeId] = useState(WORKED_EXAMPLE_INPUT.marqueeId);
  const [packageId, setPackageId] = useState<string>(WORKED_EXAMPLE_INPUT.packageId);
  const [guests, setGuests] = useState(WORKED_EXAMPLE_INPUT.guests);
  const [layoutMode, setLayoutMode] = useState<'seated' | 'standing'>('seated');
  const [zoneId, setZoneId] = useState(WORKED_EXAMPLE_INPUT.zoneId);
  const [extraQuantities, setExtraQuantities] = useState<Record<string, number>>({});
  const [includeLayout, setIncludeLayout] = useState(Boolean(WORKED_EXAMPLE_INPUT.includeLayout));
  const [includeSundayCollection, setIncludeSundayCollection] = useState(false);
  const [includeLongCarry, setIncludeLongCarry] = useState(false);

  const marqueeSelectId = useId();
  const packageSelectId = useId();
  const guestsInputId = useId();
  const zoneSelectId = useId();

  useEffect(() => {
    setHydrated(true);
  }, []);

  const result = calculateHireEstimate(
    hydrated
      ? {
          marqueeId,
          packageId,
          guests,
          layoutMode,
          extraQuantities,
          zoneId,
          includeLayout,
          includeSundayCollection,
          includeLongCarry,
        }
      : WORKED_EXAMPLE_INPUT,
  );

  const setExtraQty = (id: string, delta: number) => {
    setExtraQuantities(prev => {
      const next = Math.max(0, Math.min(10, (prev[id] ?? 0) + delta));
      return { ...prev, [id]: next };
    });
  };

  return (
    <div className="relative max-w-5xl mx-auto">
      {/* Wooden A-frame top rail */}
      <div className="h-4 bg-jute border-2 border-ink rounded-t-sm mx-4 sm:mx-10" aria-hidden="true" />

      <div className="bg-chalkboard border-4 border-jute rounded-sm p-5 sm:p-8 shadow-[6px_6px_0_rgba(42,35,32,0.35)]">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-white/20 pb-4 mb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5C35A]">
              Chalkboard tally
            </p>
            <h3 className="font-woodtype text-2xl sm:text-3xl text-[#FFFDF7] mt-1">
              {hydrated ? 'Build your hire estimate' : 'Worked example: The Fête + Harvest Trestle for 80 guests in Zone B'}
            </h3>
          </div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#E4C99A] border border-[#E4C99A]/50 px-2.5 py-1 rounded-xs">
            {business.estimateDisclaimer}
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr]">
          {/* Interactive controls */}
          <div className="space-y-5 no-print">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor={marqueeSelectId} className="block text-xs font-bold uppercase tracking-wider text-[#E4C99A]">
                  Marquee
                </label>
                <select
                  id={marqueeSelectId}
                  value={marqueeId}
                  onChange={e => setMarqueeId(e.target.value)}
                  className="w-full rounded-xs border-2 border-[#E4C99A]/60 bg-[#141A17] text-[#FFFDF7] px-3 py-2.5 text-sm font-semibold"
                >
                  {marquees.map(m => (
                    <option key={m.id} value={m.id}>
                      {m.name} ({m.widthM}×{m.lengthM} m) — {formatGbp(m.priceGbp)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor={packageSelectId} className="block text-xs font-bold uppercase tracking-wider text-[#E4C99A]">
                  Furniture package
                </label>
                <select
                  id={packageSelectId}
                  value={packageId}
                  onChange={e => setPackageId(e.target.value)}
                  className="w-full rounded-xs border-2 border-[#E4C99A]/60 bg-[#141A17] text-[#FFFDF7] px-3 py-2.5 text-sm font-semibold"
                >
                  <option value="none">No furniture package</option>
                  {furniturePackages.map(pkg => (
                    <option key={pkg.id} value={pkg.id}>
                      {pkg.name} ({pkg.pricing.unit === 'flat' ? `${formatGbp(pkg.pricing.amountGbp)} flat` : `${formatGbp(pkg.pricing.amountGbp)} / 10 guests`})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor={guestsInputId} className="block text-xs font-bold uppercase tracking-wider text-[#E4C99A]">
                  Guest count ({layoutMode})
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id={guestsInputId}
                    type="number"
                    min={10}
                    max={360}
                    value={guests}
                    onChange={e => setGuests(Math.max(1, Math.min(360, Number(e.target.value) || 10)))}
                    className="w-24 rounded-xs border-2 border-[#E4C99A]/60 bg-[#141A17] text-[#FFFDF7] px-3 py-2 font-woodtype tabular text-base"
                  />
                  <div className="inline-flex rounded-xs border border-[#E4C99A]/50 overflow-hidden text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => setLayoutMode('seated')}
                      aria-pressed={layoutMode === 'seated'}
                      className={`px-2.5 py-2 ${layoutMode === 'seated' ? 'bg-[#C8372D] text-white' : 'bg-[#141A17] text-[#E4C99A]'}`}
                    >
                      Seated
                    </button>
                    <button
                      type="button"
                      onClick={() => setLayoutMode('standing')}
                      aria-pressed={layoutMode === 'standing'}
                      className={`px-2.5 py-2 border-l border-[#E4C99A]/50 ${layoutMode === 'standing' ? 'bg-[#C8372D] text-white' : 'bg-[#141A17] text-[#E4C99A]'}`}
                    >
                      Standing
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor={zoneSelectId} className="block text-xs font-bold uppercase tracking-wider text-[#E4C99A]">
                  Delivery zone (from the hire yard)
                </label>
                <select
                  id={zoneSelectId}
                  value={zoneId}
                  onChange={e => setZoneId(e.target.value)}
                  className="w-full rounded-xs border-2 border-[#E4C99A]/60 bg-[#141A17] text-[#FFFDF7] px-3 py-2.5 text-sm font-semibold"
                >
                  {deliveryZones.map(z => (
                    <option key={z.id} value={z.id}>
                      {z.label} ({z.fromMiles}–{z.toMiles} mi) — {formatGbp(z.returnDeliveryGbp)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Extras steppers */}
            <fieldset className="space-y-2 pt-1">
              <legend className="text-xs font-bold uppercase tracking-wider text-[#E4C99A]">
                Optional extras
              </legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {extras.map(item => {
                  const qty = extraQuantities[item.id] ?? 0;
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-2 rounded-xs border border-white/15 bg-white/5 px-3 py-2 text-xs"
                    >
                      <div>
                        <p className="font-bold text-[#FFFDF7]">{item.name}</p>
                        <p className="text-[#C2B39C] tabular">{formatGbp(item.priceGbp)} {item.unit}</p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => setExtraQty(item.id, -1)}
                          aria-label={`Remove one ${item.name}`}
                          disabled={qty === 0}
                          className="w-7 h-7 rounded-xs border border-[#E4C99A]/60 text-[#FFFDF7] font-bold disabled:opacity-35"
                        >
                          −
                        </button>
                        <span className="w-5 text-center font-bold tabular text-[#FFFDF7]">{qty}</span>
                        <button
                          type="button"
                          onClick={() => setExtraQty(item.id, 1)}
                          aria-label={`Add one ${item.name}`}
                          className="w-7 h-7 rounded-xs border border-[#E4C99A]/60 text-[#FFFDF7] font-bold"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </fieldset>

            {/* Optional service checkboxes */}
            <fieldset className="space-y-2 pt-1">
              <legend className="text-xs font-bold uppercase tracking-wider text-[#E4C99A]">
                Optional crew services
              </legend>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#FFFDF7]">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeLayout}
                    onChange={e => setIncludeLayout(e.target.checked)}
                    className="w-4 h-4 accent-[#C8372D]"
                  />
                  Furniture layout (£40 / 50 guests)
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeSundayCollection}
                    onChange={e => setIncludeSundayCollection(e.target.checked)}
                    className="w-4 h-4 accent-[#C8372D]"
                  />
                  Sunday collection (£90)
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeLongCarry}
                    onChange={e => setIncludeLongCarry(e.target.checked)}
                    className="w-4 h-4 accent-[#C8372D]"
                  />
                  Long carry 50–150 m (£45)
                </label>
              </div>
            </fieldset>
          </div>

          {/* Itemised tally & warnings */}
          <div className="flex flex-col justify-between rounded-xs border-2 border-dashed border-[#E4C99A]/45 bg-[#141A17]/80 p-5">
            <div className="space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F5C35A]">
                Itemised estimate (incl. VAT)
              </p>

              <dl className="divide-y divide-white/15 text-sm">
                {result.lines.map(line => (
                  <div key={line.id} className="py-2.5 flex items-baseline justify-between gap-4">
                    <div>
                      <dt className="font-bold text-[#FFFDF7]">{line.label}</dt>
                      {line.detail ? (
                        <dd className="text-xs text-[#C2B39C] mt-0.5">{line.detail}</dd>
                      ) : null}
                    </div>
                    <dd className="font-bold tabular text-[#FFFDF7] shrink-0">
                      {formatGbp(line.amountGbp)}
                    </dd>
                  </div>
                ))}
              </dl>

              {result.warnings.length > 0 ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-xs border-2 border-[#F5C35A] bg-[#F5C35A]/15 p-3 space-y-1.5 text-xs text-[#FFFDF7]"
                >
                  <p className="font-bold uppercase tracking-wider text-[#F5C35A]">Notes to check</p>
                  <ul className="list-disc pl-4 space-y-1">
                    {result.warnings.map(warning => (
                      <li key={warning}>{warning}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>

            <div className="mt-6 pt-4 border-t-2 border-[#E4C99A]/50 space-y-3">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm font-bold uppercase tracking-wider text-[#E4C99A]">
                  Indicative total
                </span>
                <span className="font-woodtype tabular text-3xl sm:text-4xl text-[#F5C35A]">
                  {formatGbp(result.totalGbp)}
                </span>
              </div>
              <p className="text-xs text-[#C2B39C]">
                {business.estimateDisclaimer} {business.availabilityDisclaimer}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <SiteLink href="/contact/" className="button text-sm">
                  Enquire about your date
                </SiteLink>
                <a href="#delivery-zones" className="text-xs font-semibold text-[#E4C99A] underline">
                  See zone price table
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wooden A-frame feet */}
      <div className="flex justify-between px-8 sm:px-16 pointer-events-none no-print" aria-hidden="true">
        <div className="w-5 h-6 bg-jute border-x-2 border-b-2 border-ink" />
        <div className="w-5 h-6 bg-jute border-x-2 border-b-2 border-ink" />
      </div>
    </div>
  );
}
