import config from '../site.config.json' with { type: 'json' };
import { groupHours } from '../lib/hours.ts';
import { hireOfficeHours } from './hours.ts';

export const headline: string = "Canvas up, bunting out.";
export const introduction = "Marquees, trestle tables and festoon lights for garden weddings, fêtes and big birthdays across Sussex: delivered, built and collected by our own crew.";
export const publicEmail = "hello@next-partyhire-festive.jamstacks.net";
export const publicPhone: string = "01632 960418";
export const yardLocality: string = "Lewes, East Sussex";
export const serviceArea: string = "Sussex and nearby counties";

export const business = {
  name: config.name,
  shortName: config.name.replace(/\s+(?:Event|Party|Marquee) Hire$/i, ''),
  introduction,
  metaDescription: config.description,
  email: publicEmail,
  phone: publicPhone,
  phoneHref: publicPhone ? 'tel:' + publicPhone.replace(/[^\d+]/g, '') : '',
  locality: yardLocality,
  serviceArea,
  viewingNote: 'Yard viewings are by appointment only, arranged by reply to an enquiry.',
  hoursSummary: groupHours(hireOfficeHours).map(({ label, value }) => label + ' ' + value).join(', '),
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
