import type { ReactNode } from 'react';
import { business } from '../content/business';
import { deliveryZones } from '../content/delivery';
import { furniturePackages } from '../content/furniture';
import { hireOfficeHours } from '../content/hours';
import { formatGbp } from '../lib/estimate';
import { DeliveryRingsArt } from './art/delivery-and-404';
import {
  ContourLines,
  DownsEdge,
  FestoonString,
  KraftHireTag,
  LawnDaisies,
  SaggingRope,
  ScallopedValance,
} from './art/fete-motifs';
import { HeroFetePainting } from './art/hero-scene';
import { LawnPlan } from './lawn-plan';
import { OpenBadge } from './open-badge';
import { SiteLink } from './site-link';

/* 1. HERO */
function HeroRoot({
  children,
  facts,
}: {
  children: ReactNode;
  facts: { label: string; detail: string }[];
}) {
  return (
    <section className="relative isolate overflow-x-clip bg-canvas-weave">
      {/* Night sky over the open left side (dark mode only) */}
      <div className="hero-stars absolute inset-0 -z-20" aria-hidden="true" />

      <div className="flex flex-col lg:block lg:min-h-[40rem] xl:min-h-[44rem]">
        {/* The painting: stacked under the copy on small screens, bleeding off the right edge on desktop */}
        <HeroFetePainting className="order-2 -mt-4 w-full aspect-[5/4] sm:aspect-[16/10] lg:absolute lg:top-0 lg:right-0 lg:mt-0 lg:w-[min(82%,80rem)] lg:aspect-[1246/742] lg:-z-10 [&_img]:object-[70%_50%]" />

        <div className="wrap relative order-1 pt-8 sm:pt-12 lg:pt-14 xl:pt-16 lg:pb-10">
          <div className="hero-wash absolute -left-24 -right-8 -top-10 -bottom-16 -z-10 hidden lg:block" aria-hidden="true" />
          <div className="max-w-[33rem] xl:max-w-[36rem] space-y-6">{children}</div>
        </div>
      </div>

      {/* Fact tags swinging from a sagging jute rope across the foot of the scene */}
      <div className="wrap relative z-10 pb-4">
        <SaggingRope sag={12} className="hidden sm:block absolute inset-x-0 top-0 h-10" />
        <ul className="grid gap-6 sm:grid-cols-3 pt-6 sm:pt-7">
          {facts.map((fact, idx) => (
            <li key={fact.label} className={idx === 1 ? 'sm:translate-y-3' : ''}>
              <KraftHireTag
                tilt={idx === 0 ? 'left' : idx === 2 ? 'right' : 'none'}
                eyebrow={`0${idx + 1} · Yard promise`}
                value={<span className="text-base sm:text-lg leading-snug block">{fact.label}</span>}
                sublabel={fact.detail}
                className="h-full"
              />
            </li>
          ))}
        </ul>
      </div>

      {/* The hillside roll down into the lawn band below */}
      <DownsEdge className="relative -mb-px mt-2" />
    </section>
  );
}

function HeroHeading({ children }: { children: string }) {
  const punctuation = /[,;:.!?]\s+/.exec(children);
  const splitAt = punctuation ? punctuation.index + 1 : children.lastIndexOf(' ');

  return (
    <h1 className="text-[clamp(2.8rem,7.4vw,5.6rem)] leading-[0.98] wrap-anywhere text-ink tracking-tight [&_em]:not-italic [&_em]:text-accent [&_em]:block">
      {splitAt > 0 ? <>{children.slice(0, splitAt)}{' '}<em>{children.slice(splitAt).trimStart()}</em></> : children}
    </h1>
  );
}

function HeroIntro({ children }: { children: ReactNode }) {
  return <p className="text-base sm:text-lg text-muted max-w-[44ch] leading-relaxed">{children}</p>;
}

function HeroActions({ primary, secondary }: { primary: ReactNode; secondary: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-3 pt-1">
      <SiteLink href="/contact/" className="button">
        {primary}
      </SiteLink>
      <SiteLink href="/marquees/" className="button button-quiet">
        {secondary}
      </SiteLink>
    </div>
  );
}

export const HomeHero = Object.assign(HeroRoot, {
  Heading: HeroHeading,
  Intro: HeroIntro,
  Actions: HeroActions,
});

/* 2. FIND YOUR MARQUEE (LAWN BAND) */
export function HomeLawnSection({
  eyebrow,
  heading,
  intro,
}: {
  eyebrow: string;
  heading: ReactNode;
  intro: ReactNode;
}) {
  return (
    <section className="relative isolate bg-lawn-mown pt-6 pb-20 sm:pb-24">
      <LawnDaisies className="-z-10" />
      <div className="wrap space-y-6">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-mustard">{eyebrow}</p>
          <h2 className="text-3xl sm:text-4xl text-lawn-ink">{heading}</h2>
          <p className="text-lawn-ink/90 text-base sm:text-lg">{intro}</p>
        </div>
        <LawnPlan variant="compact" defaultGuests={80} />
      </div>
    </section>
  );
}

/* 3. FURNISH IT (TRESTLE TABLE SPREAD) */
export function HomeFurnitureSection({
  eyebrow,
  heading,
  intro,
  cta,
}: {
  eyebrow: string;
  heading: ReactNode;
  intro: ReactNode;
  cta: ReactNode;
}) {
  return (
    <section className="bg-gingham edge-pinked-top">
      <div className="wrap space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4 bg-surface/90 border-2 border-ink rounded-sm p-5 sm:p-6 shadow-[4px_4px_0_rgba(42,35,32,0.18)]">
          <div className="max-w-2xl space-y-2">
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="text-3xl sm:text-4xl text-ink">{heading}</h2>
            <p className="text-muted text-base sm:text-lg">{intro}</p>
          </div>
          <SiteLink href="/furniture/" className="button button-quiet text-sm">
            {cta}
          </SiteLink>
        </div>

        {/* Long trestle-table perspective deck */}
        {/* Four place cards set along the gingham tablecloth */}
        <div className="relative pb-2">
          <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {furniturePackages.map((pkg, idx) => (
              <article
                key={pkg.id}
                className={`place-card flex flex-col justify-between bg-surface border-2 border-ink rounded-sm p-5 pt-8 shadow-[4px_4px_0_rgba(42,35,32,0.2)] ${idx % 2 === 0 ? 'lg:-rotate-1' : 'lg:rotate-1 lg:translate-y-3'}`}
              >
                <div className="space-y-2.5">
                  <p className="text-[0.7rem] font-extrabold uppercase tracking-[0.14em] text-muted">
                    Setting 0{idx + 1} · {pkg.minGuests}–{pkg.maxGuests} guests
                  </p>
                  <h3 className="text-xl text-ink">{pkg.name}</h3>
                  <p className="text-sm text-muted leading-relaxed">{pkg.summary}</p>
                </div>

                <div className="mt-6 pt-3 border-t border-line/70 flex items-end justify-between gap-3">
                  <KraftHireTag
                    tilt={idx % 2 === 0 ? 'left' : 'right'}
                    value={formatGbp(pkg.pricing.amountGbp)}
                    sublabel={pkg.pricing.unit === 'flat' ? 'flat fee' : 'per 10 guests'}
                    className="px-3 pt-5 pb-2.5"
                  />
                  <SiteLink href={`/furniture/#${pkg.id}`} className="text-link text-sm shrink-0">
                    Details →
                  </SiteLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* 4. HOW A HIRE WEEKEND RUNS (JUTE ROPE TIMELINE) */
export interface WeekendStep {
  initial: string;
  day: string;
  title: string;
  note: string;
}

export function HomeTimelineSection({
  eyebrow,
  heading,
  steps,
}: {
  eyebrow: string;
  heading: ReactNode;
  steps: WeekendStep[];
}) {
  return (
    <section className="relative bg-awning-stripes border-y-2 border-ink pb-14 sm:pb-18">
      {/* Marquee eave with a festoon string looping beneath it */}
      <ScallopedValance count={30} />
      <FestoonString count={16} sag={18} className="h-12 sm:h-14 -mt-1 px-2" />
      <div className="wrap space-y-8 mt-4">
        <div className="max-w-2xl space-y-2 bg-bg/85 border-2 border-ink rounded-sm px-5 py-4 inline-block">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="text-3xl sm:text-4xl text-ink">{heading}</h2>
        </div>

        <div className="relative">
          {/* Horizontal jute rope on desktop */}
          <div className="hidden md:block absolute left-8 right-8 top-11 h-2 bg-jute border-y border-ink" aria-hidden="true" />
          {/* Vertical jute rope on mobile */}
          <div className="md:hidden absolute left-7 top-6 bottom-6 w-2 bg-jute border-x border-ink" aria-hidden="true" />

          <ol className="grid gap-6 md:grid-cols-4">
            {steps.map(step => (
              <li key={step.day} className="relative pl-16 md:pl-0 md:pt-20">
                {/* Knotted Holtwood day medallion */}
                <div className="absolute left-0 top-1 md:left-4 md:top-2 w-14 h-14 md:w-16 md:h-16 rounded-full bg-surface border-2 border-ink shadow-[3px_3px_0_var(--text)] flex items-center justify-center">
                  <span className="font-woodtype text-2xl md:text-3xl text-accent leading-none">
                    {step.initial}
                  </span>
                </div>
                <div className="bg-surface border-2 border-ink rounded-sm p-4 shadow-[3px_3px_0_rgba(42,35,32,0.18)] h-full">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-accent-ink">
                    {step.day}
                  </p>
                  <h3 className="text-lg text-ink mt-1">{step.title}</h3>
                  <p className="text-sm text-muted mt-1.5 leading-relaxed">{step.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* 5. WHAT DELIVERY COSTS (DELIVERY RINGS) */
export function HomeDeliverySection({
  eyebrow,
  heading,
  intro,
  cta,
}: {
  eyebrow: string;
  heading: ReactNode;
  intro: ReactNode;
  cta: ReactNode;
}) {
  return (
    <section className="relative isolate bg-canvas-weave py-16 sm:py-20">
      <ContourLines className="-z-10" />
      <div className="wrap grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="bg-surface border-2 border-ink rounded-sm p-4 sm:p-6 shadow-[5px_5px_0_rgba(42,35,32,0.2)]">
          <DeliveryRingsArt showPriceTags />
        </div>

        <div className="space-y-5">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="text-3xl sm:text-4xl text-ink">{heading}</h2>
          <p className="text-muted text-base sm:text-lg leading-relaxed">{intro}</p>

          <dl className="grid gap-3 sm:grid-cols-2">
            {deliveryZones.map(zone => (
              <div
                key={zone.id}
                className="bg-kraft border-2 border-ink rounded-xs p-3.5 shadow-[2px_2px_0_var(--text)]"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="font-woodtype text-base text-kraft-ink">{zone.label}</dt>
                  <dd className="font-woodtype tabular text-lg text-kraft-ink">
                    {formatGbp(zone.returnDeliveryGbp)}
                  </dd>
                </div>
                <p className="text-xs font-bold text-kraft-ink/80 mt-0.5 tabular">
                  {zone.fromMiles}–{zone.toMiles} miles
                </p>
                {zone.exampleTowns.length > 0 && <p className="text-xs text-kraft-ink/90 mt-1">{zone.exampleTowns.join(', ')}</p>}
              </div>
            ))}
          </dl>

          <div className="pt-2">
            <SiteLink href="/delivery/" className="button button-quiet">
              {cta}
            </SiteLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 6. BEFORE YOU ENQUIRE (RED-AND-CREAM STRIPED BAND) */
export function HomeClosingSection({
  eyebrow,
  heading,
  copy,
  cta,
}: {
  eyebrow: string;
  heading: ReactNode;
  copy: ReactNode;
  cta: ReactNode;
}) {
  return (
    <section className="relative bg-red-awning pb-16">
      <ScallopedValance count={26} />
      <FestoonString count={20} sag={22} className="h-14 -mt-1" />

      <div className="wrap mt-6">
        <div className="max-w-3xl mx-auto field-sign-board rounded-sm p-6 sm:p-10 text-center space-y-5">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="text-3xl sm:text-4xl text-ink">{heading}</h2>
          <p className="text-muted text-base sm:text-lg max-w-xl mx-auto">{copy}</p>

          {hireOfficeHours.length > 0 && (
            <div className="inline-flex flex-wrap items-center justify-center gap-3 bg-stripe border-2 border-line rounded-sm px-4 py-2.5 text-sm font-semibold text-ink">
              <span>{business.hoursSummary}</span>
              <span aria-hidden="true">·</span>
              <span className="font-bold text-accent-ink">
                <OpenBadge hours={hireOfficeHours} />
              </span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-base font-semibold">
            <a className="text-link wrap-anywhere" href={`mailto:${business.email}`}>
              {business.email}
            </a>
            {business.phone ? (
              <a className="text-link tabular" href={business.phoneHref}>
                {business.phone}
              </a>
            ) : null}
          </div>

          <div className="pt-2">
            <SiteLink href="/contact/" className="button">
              {cta}
            </SiteLink>
          </div>
        </div>
      </div>
    </section>
  );
}
