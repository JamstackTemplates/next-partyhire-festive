import { DarkModeToggle } from 'jamstacks';
import { business } from '../content/business';
import { BuntingLine, ScallopedValance } from './art/fete-motifs';
import { SiteLink } from './site-link';

/** Wordmark with an ampersand drawn as a twist of jute twine. */
function Wordmark() {
  const match = /^(.+?)\s+&\s+(.+)$/.exec(business.shortName);
  const [, first, second] = match ?? [null, business.shortName, ''];
  const labelClass = 'font-woodtype text-lg sm:text-xl tracking-wide leading-none wrap-anywhere';

  return (
    <SiteLink
      href="/"
      className="group inline-flex items-center gap-1.5 text-ink no-underline hover:no-underline min-w-0 max-w-full"
      aria-label={business.name + ' — Home'}
    >
      <span className={labelClass}>{first}</span>
      {second && (
        <>
          <svg
            viewBox="0 0 28 30"
            className="w-6 h-7 shrink-0"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M20 24 L9 12 C6 8.5 8 4 12.5 4 C16.5 4 18 7.5 15 10.5 L8.5 16.5 C5 19.5 6.5 25.5 12 25.5 C16.5 25.5 19.5 22 22 17"
              stroke="var(--jute)"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M20 24 L9 12 C6 8.5 8 4 12.5 4 C16.5 4 18 7.5 15 10.5 L8.5 16.5 C5 19.5 6.5 25.5 12 25.5 C16.5 25.5 19.5 22 22 17"
              stroke="var(--text)"
              strokeWidth="1.5"
              strokeDasharray="3 3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className={labelClass}>{second}</span>
        </>
      )}
    </SiteLink>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header relative z-30 bg-surface">
      <div className="wrap py-2.5 sm:py-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <Wordmark />
        <div className="flex items-center gap-2 sm:order-3">
          <DarkModeToggle />
          <SiteLink
            href="/contact/"
            markCurrent="page"
            className="button text-sm px-3.5 sm:px-4 py-1.5 min-h-9 sm:min-h-10"
          >
            Enquire
          </SiteLink>
        </div>
        <nav
          aria-label="Main"
          className="w-full sm:w-auto sm:order-2 sm:ml-auto flex items-center gap-x-5 sm:gap-x-6 text-sm sm:text-base font-semibold border-t border-line/60 pt-2 sm:border-t-0 sm:pt-0"
        >
          <SiteLink href="/marquees/" markCurrent="page" className="text-ink hover:text-accent-ink py-0.5">
            Marquees
          </SiteLink>
          <SiteLink href="/furniture/" markCurrent="page" className="text-ink hover:text-accent-ink py-0.5">
            Furniture
          </SiteLink>
          <SiteLink href="/delivery/" markCurrent="page" className="text-ink hover:text-accent-ink py-0.5">
            Delivery &amp; setup
          </SiteLink>
        </nav>
      </div>
      <ScallopedValance count={26} />
      <div className="hidden lg:block -mt-1 max-w-5xl mx-auto px-8">
        <BuntingLine count={16} compact />
      </div>
    </header>
  );
}
