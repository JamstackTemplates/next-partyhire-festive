import { business } from '../content/business';
import { hireOfficeHours } from '../content/hours';
import { GrassFringe, TentPegCorner } from './art/fete-motifs';
import { OpenBadge } from './open-badge';
import { SiteLink } from './site-link';

export function SiteFooter() {
  return (
    <footer className="relative isolate bg-lawn-mown pt-10 pb-8 mt-0">
      {/* Mown-grass fringe growing up into the band above */}
      <GrassFringe className="absolute inset-x-0 bottom-full h-5 sm:h-6 -mb-px" />
      {/* Tent pegs along the top edge */}
      <div className="wrap flex justify-between -mt-14 mb-4 pointer-events-none no-print" aria-hidden="true">
        <TentPegCorner />
        <TentPegCorner flip />
      </div>

      {/* Painted field sign on two timber posts */}
      <div className="wrap">
        <div className="relative max-w-5xl mx-auto">
          <div className="field-sign-board rounded-sm p-6 sm:p-8 grid gap-8 md:grid-cols-[1.3fr_1fr_auto]">
            <div className="space-y-2.5">
              <p className="font-woodtype text-xl sm:text-2xl text-ink">{business.name}</p>
              <p className="text-sm text-muted max-w-prose">
                Marquee and party-furniture hire{business.locality && ' near ' + business.locality}.
                {business.serviceArea && <> Delivery area: {business.serviceArea}.</>}
              </p>
              <p className="text-xs text-muted">{business.viewingNote}</p>
            </div>

            <div className="space-y-2 text-sm">
              <p className="eyebrow">Hire office</p>
              <p className="font-semibold text-ink">
                <a className="text-link wrap-anywhere" href={`mailto:${business.email}`}>
                  {business.email}
                </a>
              </p>
              {business.phone ? (
                <p className="font-semibold tabular">
                  <a className="text-link" href={business.phoneHref}>
                    {business.phone}
                  </a>
                </p>
              ) : null}
              {hireOfficeHours.length > 0 && (
                <>
                  <p className="text-muted">{business.hoursSummary}</p>
                  <p className="inline-block text-xs font-bold bg-stripe border border-line rounded-sm px-2.5 py-1 text-ink">
                    <OpenBadge hours={hireOfficeHours} />
                  </p>
                </>
              )}
            </div>

            <nav aria-label="Footer" className="flex flex-col gap-2 text-sm font-semibold">
              <p className="eyebrow">Pages</p>
              <SiteLink href="/" className="text-ink hover:text-accent-ink">Home</SiteLink>
              <SiteLink href="/marquees/" className="text-ink hover:text-accent-ink">Marquees</SiteLink>
              <SiteLink href="/furniture/" className="text-ink hover:text-accent-ink">Furniture</SiteLink>
              <SiteLink href="/delivery/" className="text-ink hover:text-accent-ink">Delivery &amp; setup</SiteLink>
              <SiteLink href="/contact/" className="text-accent-ink hover:underline">Enquire</SiteLink>
            </nav>
          </div>

          {/* Two wooden posts holding the field sign */}
          <div className="flex justify-around px-10 sm:px-24 pointer-events-none no-print" aria-hidden="true">
            <div className="w-4 sm:w-5 h-7 bg-jute border-x-2 border-b-2 border-ink" />
            <div className="w-4 sm:w-5 h-7 bg-jute border-x-2 border-b-2 border-ink" />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-xs text-lawn-ink/90">
          <p>{business.name} · {business.vatNote}</p>
          <span title="Made with love by jamstacks.net">
            with <span role="img" aria-label="love">❤️</span>{' '}
            <a className="text-lawn-ink underline hover:opacity-85" href="https://jamstacks.net">
              jamstacks.net
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
