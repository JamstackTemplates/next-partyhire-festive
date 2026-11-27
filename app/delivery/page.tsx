import type { Metadata } from 'next';
import {
  DeliveryZonesBand,
  EstimatorBand,
  FullWeekendTimelineBand,
  GroundAccessNotesBand,
  WorksTicketBand,
} from '../../components/delivery-sections';
import { EnquiryBand } from '../../components/enquiry-band';
import { PageHead } from '../../components/page-head';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Delivery & setup',
  description:
    'Sussex delivery zones from our yard near Lewes, crew setup charges, an indicative hire estimator and our Friday-to-Monday build schedule.',
  alternates: { canonical: absoluteUrl('/delivery/') },
};

export default function DeliveryPage() {
  return (
    <>
      <PageHead eyebrow="Delivery & setup" title="Delivery & setup" motif="lorry">
        <p>
          One return delivery charge covers drop-off and collection. Marquee builds are always
          included. Furniture layout is optional.
        </p>
      </PageHead>

      <DeliveryZonesBand />

      <WorksTicketBand />

      <EstimatorBand />

      <FullWeekendTimelineBand
        heading="Hire weekend timeline"
        steps={[
          {
            initial: 'F',
            day: 'Friday',
            crewAction:
              'Our build crew arrives in the agreed window, pitches the marquee, lays coir matting and unloads your furniture.',
            customerAction:
              'Keep the drive clear for our 3.5 t van, mow the lawn the day before, and point out any buried pipes or cables.',
          },
          {
            initial: 'S',
            day: 'Saturday',
            crewAction:
              'You have our yard mobile number on the works ticket in case the Sussex wind shifts and you want advice on side walls.',
            customerAction:
              'Dress the tables, switch on the festoons at dusk and enjoy your event.',
          },
          {
            initial: 'S',
            day: 'Sunday',
            crewAction:
              'Standard hires stay pitched all Sunday so nobody is rushing with a hangover. Early Sunday collection can be added (£90).',
            customerAction:
              'Clear personal decorations, crockery and hired glassware before Monday morning.',
          },
          {
            initial: 'M',
            day: 'Monday',
            crewAction:
              'We return to fold and load furniture, lower the canvas, pull every peg and sweep the pitch.',
            customerAction:
              'Leave gates unlocked and access clear; you do not need to be home if we have clear entry.',
          },
        ]}
      />

      <GroundAccessNotesBand
        heading="Ground & access notes"
        notes={[
          'Allow 2 m clear on every side for guy ropes and pegs (3 m for traditional pole marquees).',
          'Level grass or firm pasture works best; tell us about slopes, soft ground or overhanging trees.',
          'Check for buried water pipes, septic tanks or electric cables where pegs will be driven.',
          'Access for a 3.5 t van within 50 m of the pitch keeps delivery straightforward; 50–150 m carries a £45 long-carry fee.',
          'We can’t peg into tarmac; ask about ballast weights for hard ground.',
          'Yard viewings near Lewes are by appointment only, arranged by reply to an enquiry.',
        ]}
      />

      <EnquiryBand>
        <EnquiryBand.Heading>Ready for a written quote?</EnquiryBand.Heading>
        <EnquiryBand.Copy>
          Send us your event date, postcode and rough numbers. We’ll confirm availability, check
          access and reply with a firm written quote.
        </EnquiryBand.Copy>
        <EnquiryBand.Action>Enquire about your date</EnquiryBand.Action>
      </EnquiryBand>
    </>
  );
}
