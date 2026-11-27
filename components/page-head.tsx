import type { ReactNode } from 'react';
import { DownsEdge, JuteRopeRule } from './art/fete-motifs';
import { FoldingChairIcon, LorryIcon, TapeMeasureIcon, TentPegIcon } from './art/icons';

export type PageHeadMotif = 'tape-measure' | 'folding-chair' | 'lorry' | 'hire-tag';

function MotifBadge({ motif }: { motif: PageHeadMotif }) {
  return (
    <div
      className="hidden sm:flex items-center justify-center w-14 h-14 rounded-sm bg-kraft border-2 border-ink shadow-[3px_3px_0_var(--text)] -rotate-3 shrink-0 text-kraft-ink"
      aria-hidden="true"
    >
      {motif === 'tape-measure' && <TapeMeasureIcon className="w-8 h-8" />}
      {motif === 'folding-chair' && <FoldingChairIcon className="w-8 h-8" />}
      {motif === 'lorry' && <LorryIcon className="w-8 h-8" />}
      {motif === 'hire-tag' && <TentPegIcon className="w-8 h-8" />}
    </div>
  );
}

/**
 * Painted wooden field sign on two timber posts standing in a lawn strip,
 * with a page-specific motif beside the sign and a jute rope rule + intro beneath.
 */
export function PageHead({
  eyebrow,
  title,
  children,
  id,
  motif = 'tape-measure',
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  id?: string;
  motif?: PageHeadMotif;
}) {
  return (
    <header className="relative">
      {/* Field sign standing in front of the South Downs, its posts planted in the lawn */}
      <div className="relative isolate overflow-hidden bg-canvas-weave pt-8 sm:pt-12">
        <div className="hero-stars absolute inset-0 -z-20" aria-hidden="true" />
        <div className="wrap relative z-10">
          <div className="max-w-4xl">
            <div className="field-sign-board rounded-sm px-5 py-5 sm:px-8 sm:py-6 flex items-center justify-between gap-6">
              <div>
                <p className="eyebrow">{eyebrow}</p>
                <h1
                  id={id}
                  className="mt-2 text-[clamp(2rem,5.2vw,3.6rem)] text-ink leading-[1.08]"
                >
                  {title}
                </h1>
              </div>
              <MotifBadge motif={motif} />
            </div>
            {/* Two wooden posts driven down into the lawn */}
            <div className="flex gap-24 sm:gap-48 pl-10 sm:pl-16 pointer-events-none no-print" aria-hidden="true">
              <div className="w-4 h-14 sm:h-20 bg-jute border-x-2 border-ink" />
              <div className="w-4 h-14 sm:h-20 bg-jute border-x-2 border-ink" />
            </div>
          </div>
        </div>
        <DownsEdge
          back="var(--hill-far)"
          front="var(--lawn)"
          className="absolute inset-x-0 bottom-3 -z-10"
        />
        <div className="absolute inset-x-0 bottom-0 h-4 bg-lawn -z-10" aria-hidden="true" />
        <div className="relative border-b-2 border-ink" aria-hidden="true" />
      </div>

      {/* Jute rope rule and intro beneath */}
      {children ? (
        <div className="wrap pt-6 pb-8">
          <div className="max-w-3xl space-y-4">
            <JuteRopeRule />
            <div className="text-[clamp(1.04rem,1.5vw,1.2rem)] text-muted leading-relaxed">
              {children}
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
