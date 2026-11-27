import type { Metadata } from 'next';
import { EnquiryBand } from '../../components/enquiry-band';
import {
  ExtrasPegboard,
  FurnitureTrestleSpread,
  PairsWellWithRibbon,
} from '../../components/furniture-sections';
import { PageHead } from '../../components/page-head';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Furniture & extras',
  description:
    'Trestle tables, round dining tables, dancefloors, chesterfield lounge sets, warm festoon lighting, bunting and heaters for Sussex marquee events.',
  alternates: { canonical: absoluteUrl('/furniture/') },
};

export default function FurniturePage() {
  return (
    <>
      <PageHead eyebrow="Furniture" title="Furniture & extras" motif="folding-chair">
        <p>
          Packages scale with your guest list. Add lighting, heaters and bunting to finish the tent.
        </p>
      </PageHead>

      <FurnitureTrestleSpread />

      <ExtrasPegboard />

      <PairsWellWithRibbon />

      <EnquiryBand>
        <EnquiryBand.Heading>Mix and match for your guest list</EnquiryBand.Heading>
        <EnquiryBand.Copy>
          Combine dining tables with a dancefloor or lounge snug, or ask about individual extras.
          We’ll include every item on your written quote.
        </EnquiryBand.Copy>
        <EnquiryBand.Action>Enquire about your date</EnquiryBand.Action>
      </EnquiryBand>
    </>
  );
}
