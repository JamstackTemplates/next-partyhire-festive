import type { Metadata } from 'next';
import { KraftHireTag, ScallopedValance } from '../../components/art/fete-motifs';
import { CopyEmail } from '../../components/copy-email';
import { JamstacksSupportForm } from '../../components/jamstacks-support-form';
import { OpenBadge } from '../../components/open-badge';
import { PageHead } from '../../components/page-head';
import { business } from '../../content/business';
import { hireOfficeHours } from '../../content/hours';
import { absoluteUrl } from '../../lib/paths';
import { site } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Enquire',
  description: business.enquiries.introduction,
  alternates: { canonical: absoluteUrl('/contact/') },
};

export default function ContactPage() {
  const hosted = Boolean(site.jamstacksSite && site.jamstacksEmbedUrl);

  return (
    <>
      <PageHead eyebrow="Enquire" title={business.enquiries.title} motif="hire-tag">
        <p>{business.enquiries.introduction}</p>
      </PageHead>

      <div className="wrap pb-16">
        <div className="grid gap-10 md:grid-cols-[1.15fr_0.85fr] items-start">
          {/* Hosted form (or email fallback) on canvas surface with scalloped valance top.
              At 390px, the kraft checklist tag appears above the form via order-2 md:order-1. */}
          <section
            aria-label="Availability enquiry form"
            className="order-2 md:order-1 bg-surface border-2 border-ink rounded-sm shadow-[5px_5px_0_rgba(42,35,32,0.2)] overflow-hidden"
          >
            <ScallopedValance count={14} />
            <div className="p-6 sm:p-8">
              {hosted ? (
                <JamstacksSupportForm
                  siteId={site.jamstacksSite}
                  embedUrl={site.jamstacksEmbedUrl}
                  email={business.email}
                />
              ) : (
                <div className="space-y-4">
                  <p className="eyebrow">Direct email enquiry</p>
                  <h2 className="text-2xl text-ink">Write to our hire office directly</h2>
                  <p className="text-muted leading-relaxed">
                    The online enquiry form is not connected on this preview. Send your event
                    details directly to{' '}
                    <a className="text-link wrap-anywhere" href={`mailto:${business.email}`}>
                      {business.email}
                    </a>{' '}
                    and we’ll reply with availability and a written quote.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a className="button" href={`mailto:${business.email}`}>
                      Email our hire office
                    </a>
                    <CopyEmail email={business.email} />
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Kraft hire tag checklist + painted wooden field sign with email, phone & hours */}
          <aside
            aria-label="What to include and contact details"
            className="order-1 md:order-2 space-y-8"
          >
            <KraftHireTag eyebrow="Before you write" className="p-6 pt-8">
              <h2 className="text-2xl text-kraft-ink mt-1">What to include</h2>
              <p className="text-xs text-kraft-ink/85 mt-1">
                Pop these details into your message so we can check the yard diary straight away:
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-kraft-ink">
                {business.enquiries.usefulToInclude.map(tip => (
                  <li key={tip} className="flex items-start gap-2.5">
                    <span
                      className="mt-1 inline-block w-3.5 h-3.5 rounded-xs border-2 border-kraft-ink bg-surface shrink-0"
                      aria-hidden="true"
                    />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </KraftHireTag>

            {/* Painted field sign below with email, phone, hours and open-now badge */}
            <div className="field-sign-board rounded-sm p-6 space-y-4">
              <p className="eyebrow">Hire office{business.locality && <> · {business.locality}</>}</p>

              <div className="space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-muted">Email</p>
                <a className="text-link text-base wrap-anywhere block" href={`mailto:${business.email}`}>
                  {business.email}
                </a>
                <div className="pt-1">
                  <CopyEmail email={business.email} />
                </div>
              </div>

              {business.phone ? (
                <div className="space-y-1 pt-2 border-t border-line">
                  <p className="text-xs font-bold uppercase tracking-wider text-muted">Phone</p>
                  <a
                    className="text-link text-lg tabular font-bold"
                    href={business.phoneHref}
                  >
                    {business.phone}
                  </a>
                </div>
              ) : null}

              {hireOfficeHours.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-line text-sm">
                  <p className="text-xs font-bold uppercase tracking-wider text-muted">Hire office hours</p>
                  <p className="text-ink font-medium">{business.hoursSummary}</p>
                  <p className="inline-block text-xs font-bold bg-stripe border border-line rounded-sm px-2.5 py-1 text-accent-ink">
                    <OpenBadge hours={hireOfficeHours} />
                  </p>
                </div>
              )}
              <p className="text-xs text-muted pt-1">{business.viewingNote}</p>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
