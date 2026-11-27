import type { OpeningHours } from '../lib/hours.ts';

/** Hire office and yard phone hours in Europe/London (same-day intervals only). */
export const hireOfficeHours: readonly OpeningHours[] = [
  { day: 'Monday', opens: '08:30', closes: '17:30' },
  { day: 'Tuesday', opens: '08:30', closes: '17:30' },
  { day: 'Wednesday', opens: '08:30', closes: '17:30' },
  { day: 'Thursday', opens: '08:30', closes: '17:30' },
  { day: 'Friday', opens: '08:30', closes: '17:30' },
  { day: 'Saturday', opens: '09:00', closes: '13:00' },
  { day: 'Sunday' },
];
