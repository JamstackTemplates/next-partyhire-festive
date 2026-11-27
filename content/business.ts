// Shared business details for Jubilee & Jute Event Hire.
// Update these fields when customising for your own hire yard.
export interface Business {
  /** Public display name; also update site.config.json's name when renaming. */
  name: string;
  /** Short wordmark name for headers and social artwork. */
  shortName: string;
  /** Short headline for the home page. */
  tagline: string;
  /** Plain-text introduction used by the home page and fallback metadata. */
  introduction: string;
  /** Public meta description for search and social cards. */
  metaDescription: string;
  /** Public contact address, never a private notification destination. */
  email: string;
  /** Public hire office telephone number; blank hides it. */
  phone: string;
  /** Locality description (no public street address; viewings by appointment). */
  locality: string;
  /** Summary of the delivery radius and main towns served. */
  serviceAreaSummary: string;
  /** Appointment-only viewing policy. */
  viewingNote: string;
  /** Short human-readable summary of hire office hours. */
  hoursSummary: string;
  /** Neutral static copy rendered before client-side time evaluation. */
  hoursStaticCopy: string;
  /** ISO 4217 currency code for prices and schema. */
  currency: 'GBP';
  /** VAT inclusion note shown near prices. */
  vatNote: string;
  /** Disclaimer shown alongside availability stamps. */
  availabilityDisclaimer: string;
  /** Disclaimer shown alongside the indicative hire estimator. */
  estimateDisclaimer: string;
  /** Contact copy; the hosted form supports name, email and message only. */
  enquiries: {
    /** Contact page heading. */
    title: string;
    /** No booking, payment or delivery promises. */
    introduction: string;
    /** Suggestions for the message, not additional form inputs. */
    usefulToInclude: string[];
  };
}

export const business: Business = {
  name: 'Jubilee & Jute Event Hire',
  shortName: 'Jubilee & Jute',
  tagline: 'Canvas up, bunting out.',
  introduction:
    'Marquees, trestle tables and festoon lights for garden weddings, fêtes and big birthdays across Sussex: delivered, built and collected by our own crew.',
  metaDescription:
    'Marquee and party furniture hire across Sussex: compare marquee sizes, furniture packages, delivery and setup costs, then enquire about your date.',
  email: 'hello@next-partyhire-festive.jamstacks.net',
  phone: '01632 960418',
  locality: 'near Lewes, East Sussex',
  serviceAreaSummary:
    'Within 60 miles of our yard near Lewes, East Sussex (Brighton, Eastbourne, Haywards Heath, Hastings, Worthing, Crawley, Chichester, Tunbridge Wells). Further afield by enquiry.',
  viewingNote: 'Yard viewings are by appointment only, arranged by reply to an enquiry.',
  hoursSummary: 'Mon–Fri 08:30–17:30, Sat 09:00–13:00, Sun closed',
  hoursStaticCopy: 'Hire office hours: Mon–Fri 08:30–17:30, Sat 09:00–13:00',
  currency: 'GBP',
  vatNote: 'All prices include VAT.',
  availabilityDisclaimer: 'Availability is as of our last update; we confirm by reply.',
  estimateDisclaimer: 'Indicative estimate, not a quote.',
  enquiries: {
    title: 'Enquire about your date',
    introduction:
      'Tell us about your event and we’ll check the yard diary and reply with availability and a written quote, usually within one working day. Nothing is held until you’ve accepted that quote and we’ve replied in writing.',
    usefulToInclude: [
      'Event date and any back-up date',
      'Town or postcode',
      'Guest count and seated or standing',
      'The marquee and furniture you’re considering',
      'The ground (lawn, field, gravel, slope) and how close a van can park',
    ],
  },
};
