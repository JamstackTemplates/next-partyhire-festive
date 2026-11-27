import { business } from '../content/business';
import { extras } from '../content/extras';
import { furniturePackages } from '../content/furniture';
import { marquees } from '../content/marquees';
import { formatGbp } from '../lib/estimate';
import { PackageVignette } from './art/delivery-and-404';
import { KraftHireTag } from './art/fete-motifs';
import {
  FestoonBulbIcon,
  HayBaleIcon,
  MalletIcon,
  MarqueeSilhouette,
  TentPegIcon,
} from './art/icons';
import { SiteLink } from './site-link';

function ExtraIcon({ id }: { id: string }) {
  if (id.includes('festoon') || id.includes('chandelier')) return <FestoonBulbIcon className="w-6 h-6" />;
  if (id.includes('bunting')) return <HayBaleIcon className="w-6 h-6" />;
  if (id.includes('ballast')) return <MalletIcon className="w-6 h-6" />;
  return <TentPegIcon className="w-6 h-6" />;
}

export function FurnitureTrestleSpread() {
  return (
    <section className="bg-gingham edge-pinked-top">
      <div className="wrap space-y-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="eyebrow">Four ready-made sets</p>
            <h2 className="text-3xl sm:text-4xl text-ink">Furniture packages</h2>
          </div>
          <p className="text-xs font-semibold text-muted">{business.vatNote}</p>
        </div>

        <div className="space-y-10">
          {furniturePackages.map((pkg, idx) => {
            const reverse = idx % 2 === 1;
            const unitCopy =
              pkg.pricing.unit === 'per-10-guests'
                ? 'per 10 guests (rounded up)'
                : 'flat hire-weekend fee';

            return (
              <article
                key={pkg.id}
                id={pkg.id}
                className="grid gap-6 lg:grid-cols-12 lg:items-center bg-surface border-2 border-ink rounded-sm p-5 sm:p-8 shadow-[5px_5px_0_rgba(42,35,32,0.2)]"
              >
                <div className={`lg:col-span-5 ${reverse ? 'lg:order-2' : ''}`}>
                  <PackageVignette packageId={pkg.id} />
                </div>

                <div className={`lg:col-span-7 space-y-4 ${reverse ? 'lg:order-1' : ''}`}>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-1">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-accent-ink">
                        Sized for {pkg.minGuests}–{pkg.maxGuests} guests
                      </p>
                      <h3 className="text-2xl sm:text-3xl text-ink">{pkg.name}</h3>
                    </div>

                    <KraftHireTag
                      tilt={reverse ? 'left' : 'right'}
                      value={formatGbp(pkg.pricing.amountGbp)}
                      sublabel={unitCopy}
                      className="px-4 pt-5 pb-3"
                    />
                  </div>

                  <p className="text-muted text-base">{pkg.summary}</p>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-muted mb-2">
                      {pkg.pricing.unit === 'per-10-guests'
                        ? 'Included per 10 guests'
                        : 'Included in package'}
                    </p>
                    <ul className="grid gap-1.5 sm:grid-cols-2 text-sm text-ink list-disc pl-5">
                      {pkg.contents.map(item => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ExtrasPegboard() {
  return (
    <section className="bg-stripe border-y-2 border-ink py-14 sm:py-18">
      <div className="wrap space-y-8">
        <div className="max-w-2xl space-y-2">
          <p className="eyebrow">Finishing touches</p>
          <h2 className="text-3xl sm:text-4xl text-ink">Lighting, bunting &amp; yard add-ons</h2>
          <p className="text-muted">
            Hung on our yard pegboard and priced per hire weekend, including VAT.
          </p>
        </div>

        {/* Pegboard frame */}
        <div className="bg-pegboard rounded-sm border-[6px] border-jute outline-2 outline-ink p-6 pt-8 sm:p-8 sm:pt-10 shadow-[5px_5px_0_rgba(42,35,32,0.2)]">
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {extras.map((item, idx) => (
              <li key={item.id}>
                <KraftHireTag
                  tilt={idx % 3 === 0 ? 'left' : idx % 3 === 1 ? 'right' : 'none'}
                  className="h-full flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="text-kraft-ink/90">
                      <ExtraIcon id={item.id} />
                    </div>
                    <h3 className="font-sans font-extrabold text-base text-kraft-ink leading-snug">
                      {item.name}
                    </h3>
                    <p className="text-xs text-kraft-ink/80">{item.unit}</p>
                  </div>
                  <p className="font-woodtype tabular text-2xl text-kraft-ink mt-4 pt-2 border-t border-kraft-ink/25">
                    {formatGbp(item.priceGbp)}
                  </p>
                </KraftHireTag>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function PairsWellWithRibbon() {
  const marqueeById = new Map(marquees.map(m => [m.id, m]));

  return (
    <section className="bg-canvas-weave py-14 sm:py-18">
      <div className="wrap space-y-8">
        <div className="max-w-2xl space-y-2">
          <p className="eyebrow">Matched to the canvas</p>
          <h2 className="text-3xl sm:text-4xl text-ink">Pairs well with</h2>
          <p className="text-muted">
            Jump straight to the marquee pennants that comfortably house each furniture set.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {furniturePackages.map(pkg => (
            <div
              key={pkg.id}
              className="bg-surface border-2 border-ink rounded-sm p-5 shadow-[3px_3px_0_rgba(42,35,32,0.18)] space-y-4"
            >
              <h3 className="text-xl text-ink">{pkg.name}</h3>
              <ul className="flex flex-wrap gap-3">
                {pkg.pairsWith.map(mId => {
                  const m = marqueeById.get(mId);
                  if (!m) return null;
                  return (
                    <li key={mId}>
                      <SiteLink
                        href={`/marquees/#${m.id}`}
                        className="group inline-flex items-center gap-2.5 bg-bg border-2 border-ink rounded-xs px-3 py-2 text-sm font-bold text-ink no-underline hover:bg-kraft"
                      >
                        <MarqueeSilhouette style={m.style} className="w-12 h-6 shrink-0" />
                        <span>
                          {m.name}
                          <span className="block text-[0.7rem] font-normal text-muted tabular">
                            {m.widthM} × {m.lengthM} m
                          </span>
                        </span>
                      </SiteLink>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
