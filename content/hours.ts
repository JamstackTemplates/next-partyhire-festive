import { parseOpeningHours } from '../lib/hours.ts';

export const openingSchedule = "Mo-Fr 08:30–17:30; Sa 09:00–13:00";

/** Same-day hire office and yard phone hours in the configured time zone. */
export const hireOfficeHours = parseOpeningHours(openingSchedule);
