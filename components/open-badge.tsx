'use client';

import { useEffect, useState } from 'react';
import { business } from '../content/business';
import { openingLabel, type OpeningHours } from '../lib/hours';
import { site } from '../lib/site';

/** Neutral static output; browser refreshes in the business zone (Europe/London) every minute. */
export function OpenBadge({
  hours,
  staticText = business.hoursStaticCopy,
}: {
  hours: readonly OpeningHours[];
  staticText?: string;
}) {
  const [label, setLabel] = useState(staticText);

  useEffect(() => {
    const update = () => setLabel(openingLabel(hours, site.timeZone || 'Europe/London'));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [hours]);

  return <span>{label}</span>;
}
