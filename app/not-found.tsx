import type { Metadata } from 'next';
import { BlownOffTheGreenArt } from '../components/art/delivery-and-404';
import { SiteLink } from '../components/site-link';

export const metadata: Metadata = {
  title: 'Blown off the green',
  description: 'This page has pulled its pegs and drifted off. Return to the marquees.',
};

export default function NotFound() {
  return (
    <section className="bg-canvas-weave py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-8 text-center">
        <div className="rounded-sm overflow-hidden border-2 border-ink shadow-[6px_6px_0_rgba(42,35,32,0.22)] bg-surface">
          <BlownOffTheGreenArt />
        </div>

        <div className="space-y-4 max-w-xl mx-auto">
          <p className="eyebrow">Error 404</p>
          <h1 className="text-3xl sm:text-5xl text-ink">Blown off the green</h1>
          <p className="text-base sm:text-lg text-muted">
            This page has pulled its pegs and drifted off. The marquees are still where we left
            them.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <SiteLink href="/" className="button">
              Back to Home
            </SiteLink>
            <SiteLink href="/marquees/" className="button button-quiet">
              Compare marquee sizes
            </SiteLink>
          </div>
        </div>
      </div>
    </section>
  );
}
