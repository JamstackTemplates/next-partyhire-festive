import { BEYOND_ZONE_NOTE, deliveryZones, serviceCharges } from '../content/delivery';
import { formatGbp } from '../lib/estimate';
import { DeliveryRingsArt } from './art/delivery-and-404';
import { ContourLines, GrassFringe, LawnDaisies, TentPegCorner } from './art/fete-motifs';
import { HireEstimator } from './hire-estimator';

export function DeliveryZonesBand() {
  const hasExampleTowns = deliveryZones.some(zone => zone.exampleTowns.length > 0);

  return (
    <section id="delivery-zones" className="relative isolate bg-canvas-weave border-b-2 border-ink py-14 sm:py-18">
      <ContourLines className="-z-10" />
      <div className="wrap grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="bg-surface border-2 border-ink rounded-sm p-4 sm:p-6 shadow-[5px_5px_0_rgba(42,35,32,0.2)]">
          <DeliveryRingsArt showPriceTags />
        </div>

        <div className="bg-kraft border-2 border-ink rounded-sm p-5 sm:p-7 shadow-[5px_5px_0_var(--text)] space-y-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-kraft-ink/80">
              Printed yard tariff
            </p>
            <h2 className="text-2xl sm:text-3xl text-kraft-ink mt-1">Return delivery zones</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm text-kraft-ink">
              <thead>
                <tr className="border-b-2 border-kraft-ink/40 text-xs uppercase tracking-wider">
                  <th className="py-2 pr-3">Zone</th>
                  <th className="py-2 pr-3">Distance</th>
                  <th className="py-2 pr-3">Return</th>
                  {hasExampleTowns && <th className="py-2">Example towns</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-kraft-ink/25">
                {deliveryZones.map(zone => (
                  <tr key={zone.id}>
                    <td className="py-3 pr-3 font-woodtype whitespace-nowrap">{zone.label}</td>
                    <td className="py-3 pr-3 tabular whitespace-nowrap font-semibold">
                      {zone.fromMiles}–{zone.toMiles} mi
                    </td>
                    <td className="py-3 pr-3 font-woodtype tabular whitespace-nowrap">
                      {formatGbp(zone.returnDeliveryGbp)}
                    </td>
                    {hasExampleTowns && <td className="py-3 text-xs sm:text-sm">{zone.exampleTowns.join(', ')}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs font-bold border-t border-kraft-ink/30 pt-3 text-kraft-ink">
            {BEYOND_ZONE_NOTE}. One charge covers both Friday drop-off and Monday collection.
          </p>
        </div>
      </div>
    </section>
  );
}

export function WorksTicketBand() {
  return (
    <section className="bg-awning-stripes border-b-2 border-ink py-14 sm:py-18">
      <div className="wrap">
        <div className="max-w-3xl mx-auto bg-surface border-2 border-ink shadow-[6px_6px_0_rgba(42,35,32,0.22)] relative">
          {/* Perforated top edge */}
          <div className="border-b-2 border-dashed border-ink px-6 py-4 bg-stripe flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-muted">
                Carbon-copy works ticket
              </p>
              <h2 className="text-2xl sm:text-3xl text-ink mt-0.5">Setup &amp; crew charges</h2>
            </div>
            <span className="stamp-badge text-accent-ink border-accent-ink bg-surface">
              BUILD ALWAYS INCLUDED
            </span>
          </div>

          <div className="p-6 sm:p-8 overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b-2 border-ink text-xs uppercase tracking-wider text-muted">
                  <th className="py-2 pr-3">#</th>
                  <th className="py-2 pr-3">Service</th>
                  <th className="py-2 pr-3">Charge</th>
                  <th className="py-2">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {serviceCharges.map((charge, idx) => (
                  <tr key={charge.id}>
                    <td className="py-3.5 pr-3 font-woodtype tabular text-muted">0{idx + 1}</td>
                    <td className="py-3.5 pr-3 font-bold text-ink">{charge.name}</td>
                    <td className="py-3.5 pr-3 tabular whitespace-nowrap">
                      <span className="font-woodtype text-base text-ink">
                        {charge.priceGbp === 0 ? '£0' : formatGbp(charge.priceGbp)}
                      </span>{' '}
                      <span className="text-xs text-muted">({charge.unit})</span>
                    </td>
                    <td className="py-3.5 text-muted">{charge.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

export function EstimatorBand() {
  return (
    <section id="hire-estimate" className="relative isolate bg-lawn-mown border-b-2 border-ink py-14 sm:py-18 mt-6">
      <GrassFringe className="absolute inset-x-0 bottom-full h-6 -mb-px" seed={31} />
      <LawnDaisies className="-z-10" seed={41} />
      <div className="wrap space-y-6">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-mustard">
            Rough sum before you write
          </p>
          <h2 className="text-3xl sm:text-4xl text-lawn-ink">Hire estimate</h2>
        </div>
        <HireEstimator />
      </div>
    </section>
  );
}

export interface FullTimelineStep {
  initial: string;
  day: string;
  crewAction: string;
  customerAction: string;
}

export function FullWeekendTimelineBand({
  heading,
  steps,
}: {
  heading: string;
  steps: FullTimelineStep[];
}) {
  return (
    <section className="bg-canvas-weave border-b-2 border-ink py-14 sm:py-18">
      <div className="wrap space-y-8">
        <div className="max-w-2xl space-y-2">
          <p className="eyebrow">Friday to Monday</p>
          <h2 className="text-3xl sm:text-4xl text-ink">{heading}</h2>
        </div>

        <ol className="relative space-y-5 before:hidden sm:before:block sm:before:absolute sm:before:left-7 sm:before:top-4 sm:before:bottom-4 sm:before:w-2 sm:before:bg-jute sm:before:border-x sm:before:border-ink">
          {steps.map(step => (
            <li key={step.day} className="relative sm:pl-20">
              <div className="hidden sm:flex absolute left-0 top-3 w-16 h-16 rounded-full bg-surface border-2 border-ink shadow-[3px_3px_0_var(--text)] items-center justify-center">
                <span className="font-woodtype text-3xl text-accent leading-none">{step.initial}</span>
              </div>
              <div className="bg-surface border-2 border-ink rounded-sm p-5 shadow-[3px_3px_0_rgba(42,35,32,0.16)] grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-accent-ink">
                    {step.day} · Our crew
                  </p>
                  <p className="text-ink font-semibold mt-1">{step.crewAction}</p>
                </div>
                <div className="md:border-l md:border-line md:pl-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-muted">
                    What you need to do
                  </p>
                  <p className="text-muted text-sm mt-1">{step.customerAction}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function GroundAccessNotesBand({
  heading,
  notes,
}: {
  heading: string;
  notes: string[];
}) {
  return (
    <section className="bg-surface py-14 sm:py-18 relative">
      <div className="wrap">
        <div className="max-w-4xl mx-auto border-2 border-ink rounded-sm bg-bg p-6 sm:p-8 relative shadow-[4px_4px_0_rgba(42,35,32,0.18)]">
          <div className="flex justify-between -mt-12 mb-2 pointer-events-none no-print" aria-hidden="true">
            <TentPegCorner />
            <TentPegCorner flip />
          </div>
          <p className="eyebrow">Before the lorry arrives</p>
          <h2 className="text-2xl sm:text-3xl text-ink mt-1">{heading}</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 list-disc pl-5 text-sm sm:text-base text-ink">
            {notes.map(note => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
