import { business } from '../content/business';
import {
  MARQUEE_STYLE_LABELS,
  marqueeAreaM2,
  marquees,
  type MarqueeAvailability,
} from '../content/marquees';
import { formatGbp } from '../lib/estimate';
import { GardenClearanceDiagram } from './art/delivery-and-404';
import { JuteRopeRule, KraftHireTag, LawnDaisies } from './art/fete-motifs';
import { ClockIcon, MarqueeSilhouette, TapeMeasureIcon } from './art/icons';
import { LawnPlan } from './lawn-plan';

function AvailabilityStamp({
  availability,
  note,
}: {
  availability: MarqueeAvailability;
  note?: string;
}) {
  const styles =
    availability === 'available'
      ? 'text-lawn border-lawn bg-lawn/10 dark:text-[#9FD697] dark:border-[#9FD697]'
      : availability === 'limited'
        ? 'text-[#8F5A00] border-[#8F5A00] bg-mustard/25 dark:text-mustard dark:border-mustard'
        : 'text-accent-ink border-accent-ink bg-accent/10';

  const label =
    availability === 'available'
      ? 'Available'
      : availability === 'limited'
        ? 'Limited'
        : 'Waitlist';

  return (
    <div className="space-y-1">
      <span className={`stamp-badge ${styles}`}>{label}</span>
      {note ? <p className="text-xs font-semibold text-muted">{note}</p> : null}
    </div>
  );
}

export function MarqueeLawnBand() {
  return (
    <section aria-label="Interactive lawn plan" className="relative isolate bg-lawn-mown border-b-2 border-ink py-12">
      <LawnDaisies className="-z-10" seed={23} />
      <div className="wrap">
        <LawnPlan variant="full" defaultGuests={80} />
      </div>
    </section>
  );
}

export function MarqueePennantLineup() {
  return (
    <section className="bg-canvas-weave py-14 sm:py-18 border-b-2 border-ink">
      <div className="wrap space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="eyebrow">The six marquees</p>
            <h2 className="text-3xl sm:text-4xl text-ink">Compare every canvas</h2>
          </div>
          <p className="text-xs font-semibold text-muted max-w-sm">
            {business.vatNote} {business.availabilityDisclaimer}
          </p>
        </div>

        {/* Shared jute rope overhead */}
        <div className="no-print" aria-hidden="true">
          <JuteRopeRule />
        </div>

        {/* Horizontally scrolling row on mobile (390px), staggered two-row grid on desktop */}
        <div className="flex lg:grid lg:grid-cols-3 gap-6 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 snap-x snap-mandatory -mx-4 px-4 lg:mx-0 lg:px-0">
          {marquees.map((m, idx) => {
            const area = marqueeAreaM2(m);
            const stagger = idx % 2 === 1 ? 'lg:mt-8' : '';
            return (
              <article
                key={m.id}
                id={m.id}
                className={`snap-start shrink-0 w-[84vw] max-w-88 lg:w-auto lg:max-w-none flex flex-col justify-between bg-surface border-2 border-ink rounded-t-sm shadow-[5px_5px_0_rgba(42,35,32,0.22)] relative ${stagger}`}
              >
                {/* Pennant top stripe & twine tie */}
                <div className="h-3 bg-accent border-b-2 border-ink" aria-hidden="true" />

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-muted">
                          {MARQUEE_STYLE_LABELS[m.style]}
                        </p>
                        <h3 className="text-2xl text-ink mt-0.5">{m.name}</h3>
                      </div>
                      <AvailabilityStamp availability={m.availability} note={m.availabilityNote} />
                    </div>

                    {/* Side-elevation silhouette */}
                    <div className="bg-bg border border-line rounded-xs p-3 text-ink">
                      <MarqueeSilhouette style={m.style} className="w-full h-16" />
                    </div>

                    {/* Key dimensions & capacities */}
                    <dl className="grid grid-cols-2 gap-3 text-sm tabular bg-stripe/60 border border-line rounded-xs p-3">
                      <div>
                        <dt className="text-xs text-muted font-semibold flex items-center gap-1">
                          <TapeMeasureIcon className="w-3.5 h-3.5" /> Footprint
                        </dt>
                        <dd className="font-bold text-ink mt-0.5">
                          {m.widthM} × {m.lengthM} m ({area} m²)
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-muted font-semibold flex items-center gap-1">
                          <ClockIcon className="w-3.5 h-3.5" /> Build time
                        </dt>
                        <dd className="font-bold text-ink mt-0.5">
                          {m.buildHours} hrs · {m.clearanceM} m clearance
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-muted font-semibold">Seated dinner</dt>
                        <dd className="font-bold text-ink mt-0.5">Up to {m.capacity.seated}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-muted font-semibold">Standing</dt>
                        <dd className="font-bold text-ink mt-0.5">Up to {m.capacity.standing}</dd>
                      </div>
                    </dl>

                    {/* Includes */}
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                        Included in hire weekend
                      </p>
                      <ul className="list-disc pl-5 space-y-1 text-sm text-ink">
                        {m.includes.map(item => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Hanging Kraft Hire Tag price */}
                  <div className="pt-4 border-t border-line flex items-center justify-between gap-4">
                    <span className="text-xs font-semibold text-muted">
                      Friday build to<br />Monday takedown
                    </span>
                    <KraftHireTag
                      tilt={idx % 2 === 0 ? 'right' : 'left'}
                      value={formatGbp(m.priceGbp)}
                      sublabel="incl. VAT & build"
                      className="px-4 pt-5 pb-2.5"
                    />
                  </div>
                </div>

                {/* Decorative pennant V-cut bottom trim */}
                <div
                  className="h-3 bg-stripe border-t-2 border-ink"
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 100% 45%, 50% 100%, 0 45%)',
                  }}
                  aria-hidden="true"
                />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function GardenFitSection({
  heading,
  rules,
}: {
  heading: string;
  rules: { title: string; detail: string }[];
}) {
  return (
    <section className="bg-surface border-b-2 border-ink py-14 sm:py-18">
      <div className="wrap grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <GardenClearanceDiagram />
        </div>
        <div className="space-y-5">
          <p className="eyebrow">Site &amp; garden checklist</p>
          <h2 className="text-3xl sm:text-4xl text-ink">{heading}</h2>
          <ol className="space-y-4">
            {rules.map((rule, idx) => (
              <li key={rule.title} className="flex gap-4 items-start">
                <span className="font-woodtype text-xl w-9 h-9 rounded-full bg-kraft border-2 border-ink text-kraft-ink flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <div>
                  <h3 className="text-lg text-ink">{rule.title}</h3>
                  <p className="text-sm sm:text-base text-muted mt-1">{rule.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function SeatingSumsSection({
  heading,
  sums,
}: {
  heading: string;
  sums: { figure: string; label: string; note: string }[];
}) {
  return (
    <section className="bg-awning-stripes py-14 sm:py-18">
      <div className="wrap space-y-8">
        <div className="max-w-2xl space-y-2">
          <p className="eyebrow">Rules of thumb</p>
          <h2 className="text-3xl sm:text-4xl text-ink">{heading}</h2>
        </div>

        <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {sums.map(item => (
            <div
              key={item.figure}
              className="bg-surface border-2 border-ink rounded-sm p-5 shadow-[4px_4px_0_rgba(42,35,32,0.2)]"
            >
              <dt className="font-woodtype tabular text-4xl sm:text-5xl text-accent leading-none">
                {item.figure}
              </dt>
              <dd className="mt-3">
                <p className="font-bold text-ink">{item.label}</p>
                <p className="text-sm text-muted mt-1">{item.note}</p>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
