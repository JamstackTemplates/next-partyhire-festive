'use client';

import { useEffect, useId, useState } from 'react';
import { marqueeAreaM2, marquees, type Marquee } from '../content/marquees';
import { formatGbp } from '../lib/estimate';
import { SiteLink } from './site-link';

export interface LawnPlanProps {
  /** Compact variant for Home; full variant with seated/standing toggle for /marquees/. */
  variant?: 'compact' | 'full';
  defaultGuests?: number;
}

const PIXELS_PER_METRE = 14;

/**
 * Signature element: "The Lawn Plan"
 * A top-down striped lawn with a 1 m grid where all six marquee footprints are drawn to scale
 * beside a scale guest figure and a 6 ft trestle table.
 */
export function LawnPlan({ variant = 'full', defaultGuests = 80 }: LawnPlanProps) {
  const [hydrated, setHydrated] = useState(false);
  const [guests, setGuests] = useState(defaultGuests);
  const [layout, setLayout] = useState<'seated' | 'standing'>('seated');
  const rangeId = useId();
  const numberId = useId();

  useEffect(() => {
    setHydrated(true);
  }, []);

  const fits = (m: Marquee) => {
    const cap = layout === 'seated' ? m.capacity.seated : m.capacity.standing;
    return guests <= cap;
  };

  const fittingMarquees = marquees.filter(fits);
  const fitCount = fittingMarquees.length;

  const statusCopy = !hydrated
    ? 'Every marquee drawn to scale on a 1 m grid'
    : fitCount === 0
      ? `No single marquee fits ${guests} ${layout} guests — enquire about linking marquees`
      : `${fitCount} ${fitCount === 1 ? 'marquee fits' : 'marquees fit'} ${guests} ${layout} guests`;

  const gridStyle = {
    backgroundImage: `
      linear-gradient(to right, rgba(255,253,247,0.16) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255,253,247,0.16) 1px, transparent 1px),
      repeating-linear-gradient(90deg, var(--lawn) 0px, var(--lawn) 56px, var(--lawn-stripe) 56px, var(--lawn-stripe) 112px)
    `,
    backgroundSize: `${PIXELS_PER_METRE}px ${PIXELS_PER_METRE}px, ${PIXELS_PER_METRE}px ${PIXELS_PER_METRE}px, 112px 112px`,
  };

  return (
    <div className="space-y-6">
      {/* Controls bar */}
      <div className="field-sign-board rounded-sm p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 no-print">
        <div className="flex flex-wrap items-center gap-4 flex-1 min-w-60">
          <div className="space-y-1">
            <label htmlFor={numberId} className="block text-xs font-bold uppercase tracking-wider text-muted">
              Guest count
            </label>
            <div className="flex items-center gap-3">
              <input
                id={numberId}
                type="number"
                min={10}
                max={360}
                step={5}
                value={guests}
                onChange={e => setGuests(Math.max(10, Math.min(360, Number(e.target.value) || 10)))}
                className="w-20 rounded-sm border-2 border-ink bg-bg px-2.5 py-1.5 font-woodtype tabular text-lg text-ink"
              />
              <input
                id={rangeId}
                type="range"
                min={10}
                max={360}
                step={5}
                value={guests}
                aria-label="Guest count slider"
                onChange={e => setGuests(Number(e.target.value))}
                className="w-36 sm:w-48 accent-accent cursor-pointer"
              />
            </div>
          </div>

          {variant === 'full' ? (
            <fieldset className="space-y-1">
              <legend className="text-xs font-bold uppercase tracking-wider text-muted">Layout</legend>
              <div className="inline-flex rounded-sm border-2 border-ink overflow-hidden">
                <button
                  type="button"
                  onClick={() => setLayout('seated')}
                  aria-pressed={layout === 'seated'}
                  className={`px-3.5 py-1.5 text-sm font-bold transition-colors ${
                    layout === 'seated'
                      ? 'bg-accent text-on-accent'
                      : 'bg-bg text-ink hover:bg-stripe'
                  }`}
                >
                  Seated dinner
                </button>
                <button
                  type="button"
                  onClick={() => setLayout('standing')}
                  aria-pressed={layout === 'standing'}
                  className={`px-3.5 py-1.5 text-sm font-bold border-l-2 border-ink transition-colors ${
                    layout === 'standing'
                      ? 'bg-accent text-on-accent'
                      : 'bg-bg text-ink hover:bg-stripe'
                  }`}
                >
                  Standing reception
                </button>
              </div>
            </fieldset>
          ) : null}
        </div>

        <p
          role="status"
          aria-live="polite"
          className="text-sm sm:text-base font-bold text-ink bg-kraft/75 border-2 border-ink rounded-sm px-3.5 py-2 tabular"
        >
          {statusCopy}
        </p>
      </div>

      {/* Striped 1 m grid lawn canvas with to-scale footprints */}
      <div
        className="relative rounded-sm border-2 border-ink p-4 sm:p-6 overflow-x-auto shadow-[5px_5px_0_rgba(42,35,32,0.25)]"
        style={gridStyle}
      >
        {/* Scale key: 1 m grid, scale guest figure & 6 ft trestle */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-5 border-b border-lawn-ink/30 text-xs font-bold text-lawn-ink">
          <div className="flex flex-wrap items-center gap-5">
            <span className="inline-flex items-center gap-2">
              <span
                className="inline-block border-2 border-lawn-ink bg-lawn-ink/20"
                style={{ width: `${PIXELS_PER_METRE}px`, height: `${PIXELS_PER_METRE}px` }}
                aria-hidden="true"
              />
              1 m × 1 m square
            </span>
            <span className="inline-flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <circle cx="8" cy="8" r="5" fill="var(--mustard)" stroke="var(--text)" strokeWidth="1.5" />
              </svg>
              Scale guest (0.6 m)
            </span>
            <span className="inline-flex items-center gap-2">
              <span
                className="inline-block bg-kraft border border-ink"
                style={{
                  width: `${Math.round(1.83 * PIXELS_PER_METRE)}px`,
                  height: `${Math.round(0.76 * PIXELS_PER_METRE)}px`,
                }}
                aria-hidden="true"
              />
              6 ft trestle (1.83 × 0.76 m)
            </span>
          </div>
          <span className="uppercase tracking-wider opacity-90">Top-down scale plan</span>
        </div>

        {/* To-scale footprints */}
        <div className="flex flex-wrap items-end gap-5 sm:gap-6">
          {marquees.map(m => {
            const isFit = !hydrated || fits(m);
            // Scale width & length proportionally (length horizontal so Grand Canvas fits comfortably)
            const pxW = Math.round(m.lengthM * PIXELS_PER_METRE);
            const pxH = Math.round(m.widthM * PIXELS_PER_METRE);
            const area = marqueeAreaM2(m);

            return (
              <SiteLink
                key={m.id}
                href={`/marquees/#${m.id}`}
                className={`lawn-footprint group relative flex flex-col justify-between p-2.5 sm:p-3 no-underline hover:no-underline border-2 rounded-xs ${
                  isFit
                    ? 'bg-surface text-ink border-ink shadow-[4px_4px_0_rgba(42,35,32,0.45)] opacity-100 hover:-translate-y-0.5'
                    : 'bg-surface/80 text-ink border-ink/50 opacity-35'
                }`}
                style={{
                  width: `${Math.max(pxW, 152)}px`,
                  minHeight: `${Math.max(pxH, 96)}px`,
                }}
              >
                {/* Highlight stripe when fitting in interactive mode */}
                {hydrated && fits(m) ? (
                  <span
                    className="absolute inset-x-0 top-0 h-1.5 bg-accent"
                    aria-hidden="true"
                  />
                ) : null}

                <div className="flex items-start justify-between gap-1.5 pt-0.5">
                  <span className="font-woodtype text-xs sm:text-sm leading-tight text-ink group-hover:text-accent-ink">
                    {m.name}
                  </span>
                  <span className="tabular text-[0.7rem] font-extrabold bg-kraft text-kraft-ink border border-ink px-1.5 py-0.5 rounded-xs shrink-0">
                    {formatGbp(m.priceGbp)}
                  </span>
                </div>

                <div className="mt-2 space-y-0.5 text-[0.72rem] leading-tight tabular">
                  <p className="font-bold text-ink">
                    {m.widthM} × {m.lengthM} m ({area} m²)
                  </p>
                  <p className="text-muted">
                    {m.capacity.seated} seated · {m.capacity.standing} standing
                  </p>
                </div>
              </SiteLink>
            );
          })}
        </div>
      </div>

      {/* Fitting marquee list alongside for compact Home view */}
      {variant === 'compact' ? (
        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <div className="flex flex-wrap items-center gap-2 text-sm text-lawn-ink">
            <span className="font-bold">Fits {guests} seated:</span>
            {fittingMarquees.length > 0 ? (
              fittingMarquees.map(m => (
                <SiteLink
                  key={m.id}
                  href={`/marquees/#${m.id}`}
                  className="bg-surface text-ink border border-ink px-2.5 py-0.5 rounded-xs text-xs font-bold no-underline hover:bg-kraft"
                >
                  {m.name} ({m.widthM}×{m.lengthM} m)
                </SiteLink>
              ))
            ) : (
              <span className="text-lawn-ink/90">Ask about linking two marquees</span>
            )}
          </div>
          <SiteLink href="/marquees/" className="button button-quiet text-sm">
            Compare all marquee sizes
          </SiteLink>
        </div>
      ) : null}
    </div>
  );
}
