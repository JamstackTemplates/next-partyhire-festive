import type { ReactNode } from 'react';
import { BuntingLine, ScallopedValance } from './art/fete-motifs';
import { SiteLink } from './site-link';

function Band({ children }: { children: ReactNode }) {
  return (
    <section className="relative bg-awning-stripes pb-16">
      <ScallopedValance count={28} />
      <div className="max-w-5xl mx-auto px-4 -mt-1">
        <BuntingLine count={12} compact />
      </div>
      <div className="wrap mt-6 text-center max-w-2xl space-y-4 field-sign-board rounded-sm p-6 sm:p-8">
        {children}
      </div>
    </section>
  );
}

function Heading({ children }: { children: ReactNode }) {
  return <h2 className="text-2xl sm:text-3xl text-ink">{children}</h2>;
}

function Copy({ children }: { children: ReactNode }) {
  return <p className="text-muted text-base sm:text-lg">{children}</p>;
}

function Action({ children }: { children: ReactNode }) {
  return (
    <div className="pt-2">
      <SiteLink href="/contact/" className="button">
        {children}
      </SiteLink>
    </div>
  );
}

export const EnquiryBand = Object.assign(Band, { Heading, Copy, Action });
