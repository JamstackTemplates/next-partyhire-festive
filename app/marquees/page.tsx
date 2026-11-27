import type { Metadata } from 'next';
import { EnquiryBand } from '../../components/enquiry-band';
import {
  GardenFitSection,
  MarqueeLawnBand,
  MarqueePennantLineup,
  SeatingSumsSection,
} from '../../components/marquee-sections';
import { PageHead } from '../../components/page-head';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Marquee sizes',
  description:
    'Compare our six marquees on a to-scale 1 m lawn plan, with seated and standing capacities, build times, garden clearance rules and weekend hire prices.',
  alternates: { canonical: absoluteUrl('/marquees/') },
};

export default function MarqueesPage() {
  return (
    <>
      <PageHead eyebrow="Marquees" title="Marquee sizes" motif="tape-measure">
        <p>
          Every marquee is priced for a hire weekend (Friday build to Monday takedown) and includes
          the walls, coir matting, our build crew and collection.
        </p>
      </PageHead>

      <MarqueeLawnBand />

      <MarqueePennantLineup />

      <GardenFitSection
        heading="Will it fit my garden?"
        rules={[
          {
            title: 'Allow 2 m clear on every side (3 m for pole marquees)',
            detail:
              'Guy ropes and wooden pegs sit outside the marquee walls. Measure your lawn to the nearest hedge, wall or overhanging branch.',
          },
          {
            title: 'Level ground with no buried pipes or cables',
            detail:
              'We drive 60 cm steel or timber stakes into grass or earth. Let us know if the lawn slopes noticeably or has shallow drainage runs.',
          },
          {
            title: 'Access for a 3.5 t van within 50 m',
            detail:
              'Our build crew can carry canvas further on request (a £45 long-carry charge applies between 50 m and 150 m).',
          },
        ]}
      />

      <SeatingSumsSection
        heading="Seating sums"
        sums={[
          {
            figure: '1.2 m²',
            label: 'Per seated guest',
            note: 'Allows comfortable space around 5 ft round tables or rustic trestle runs.',
          },
          {
            figure: '0.8 m²',
            label: 'Per standing guest',
            note: 'Ideal for drinks receptions, village fêtes and open-sided stretch tents.',
          },
          {
            figure: '16 m²',
            label: 'For a dancefloor',
            note: 'Fits our 4 × 4 m oak-effect Ceilidh Floor with room to reel around the edge.',
          },
          {
            figure: '9 m²',
            label: 'For a bar & service',
            note: 'Enough breathing room for a 3 m bar counter, chillers and serving staff.',
          },
        ]}
      />

      <EnquiryBand>
        <EnquiryBand.Heading>Found the one? Ask if it’s free on your date.</EnquiryBand.Heading>
        <EnquiryBand.Copy>
          Tell us which marquee you have in mind, your town and your rough guest count. We’ll check
          the yard diary and reply with availability and a written quote.
        </EnquiryBand.Copy>
        <EnquiryBand.Action>Enquire about your date</EnquiryBand.Action>
      </EnquiryBand>
    </>
  );
}
