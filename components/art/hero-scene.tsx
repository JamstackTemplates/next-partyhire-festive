import { asset } from '../../lib/paths';

/**
 * "Fête on the green": a 1950s railway-poster gouache painting of a red-and-cream pole marquee
 * with its front wall rolled up over a dressed trestle table, festoons along the eaves, jute
 * bunting strung to an oak, a pagoda, hay bales and guests on mown lawn stripes below the
 * South Downs. The dark-mode painting is the same scene at night, lit by festoons and lanterns.
 *
 * Both paintings fade into the page background on their left (and lower) edges through a CSS
 * mask (`.hero-painting` in app/tailwind.input.css), so the headline can sit over open sky.
 */
export function HeroFetePainting({ className = '' }: { className?: string }) {
  return (
    <div className={`hero-painting relative isolate ${className}`}>
      <img
        src={asset('/hero-light.webp')}
        alt="Painted illustration of a red-and-cream striped pole marquee on a mown Sussex lawn, its front wall rolled up over a trestle table set with wildflowers and lemonade jugs, festoon lights along the eaves, bunting strung to an oak tree, a small pagoda, hay bales and guests, with the South Downs and a flint church spire behind."
        width={1246}
        height={742}
        fetchPriority="high"
        decoding="async"
        className="hero-img-light block h-full w-full select-none object-cover"
      />
      <img
        src={asset('/hero-dark.webp')}
        alt=""
        aria-hidden="true"
        width={1246}
        height={742}
        decoding="async"
        className="hero-img-dark pointer-events-none absolute inset-0 block h-full w-full select-none object-cover"
      />
    </div>
  );
}
