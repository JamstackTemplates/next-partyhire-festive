import type { Metadata } from 'next';
import {
  HomeClosingSection,
  HomeDeliverySection,
  HomeFurnitureSection,
  HomeHero,
  HomeLawnSection,
  HomeTimelineSection,
} from '../components/home-sections';
import { business, headline } from '../content/business';
import { absoluteUrl } from '../lib/paths';
import { businessStructuredData, jsonLd } from '../lib/structured-data';

export const metadata: Metadata = {
  title: { absolute: `${business.name} — Marquee & Party Hire` },
  description: business.metaDescription,
  alternates: { canonical: absoluteUrl('/') },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(businessStructuredData()) }}
      />

      <HomeHero
        facts={[
          {
            label: 'Marquees for 20–220 seated',
            detail: 'Six footprints from a 5 × 5 m pagoda to a 12 × 24 m frame',
          },
          {
            label: 'Delivery to your venue',
            detail: business.serviceArea || 'Tell us where your event is and we’ll check delivery',
          },
          {
            label: 'Built & collected by our crew',
            detail: 'Friday build to Monday takedown — coir matting & walls included',
          },
        ]}
      >
        <p className="eyebrow">Marquee &amp; party-furniture hire{business.locality && <> · {business.locality}</>}</p>
        <HomeHero.Heading>{headline}</HomeHero.Heading>
        <HomeHero.Intro>{business.introduction}</HomeHero.Intro>
        <HomeHero.Actions
          primary="Enquire about your date"
          secondary="Compare marquee sizes"
        />
      </HomeHero>

      <HomeLawnSection
        eyebrow="The lawn plan"
        heading="Find your marquee"
        intro="Slide your guest count to see which footprints fit your lawn, drawn to scale on a 1 m grid beside a 6 ft trestle table."
      />

      <HomeFurnitureSection
        eyebrow="Trestle-table spread"
        heading="Furnish it"
        intro="Four ready-made furniture sets that scale with your guest list, from rustic harvest trestles to a ceilidh dancefloor and chesterfield snug."
        cta="See packages & add-ons"
      />

      <HomeTimelineSection
        eyebrow="Standard hire weekend"
        heading="How a hire weekend runs"
        steps={[
          {
            initial: 'F',
            day: 'Friday',
            title: 'Crew build',
            note: 'We arrive with the lorry, peg out the canvas, lay coir matting and stack or set out your furniture.',
          },
          {
            initial: 'S',
            day: 'Saturday',
            title: 'Your party',
            note: 'The lawn is yours all day and night — string your flowers, switch on the festoons and celebrate.',
          },
          {
            initial: 'S',
            day: 'Sunday',
            title: 'Slow clear-up',
            note: 'Enjoy a quiet Sunday lunch under cover and clear personal items at your own pace (early Sunday collection optional).',
          },
          {
            initial: 'M',
            day: 'Monday',
            title: 'Takedown',
            note: 'Our crew returns to fold furniture, strike the canvas, pull every peg and leave your lawn tidy.',
          },
        ]}
      />

      <HomeDeliverySection
        eyebrow={business.locality ? 'From our yard near ' + business.locality : 'From our hire yard'}
        heading="What delivery costs"
        intro="One return delivery charge covers Friday drop-off and Monday collection. Marquee build and takedown are always included in the tent price."
        cta="Delivery zones & hire estimate"
      />

      <HomeClosingSection
        eyebrow="Before you enquire"
        heading="Check our yard diary"
        copy="Tell us your date, town and guest count. We reply with availability and a written quote, usually within one working day."
        cta="Enquire about your date"
      />
    </>
  );
}
