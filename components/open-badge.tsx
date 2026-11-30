'use client';

import { useEffect, useState } from 'react';
import { openingLabel, type OpeningHours } from '../lib/hours';
import { site } from '../lib/site';

/** Neutral static output; browser refreshes in the configured business zone every minute. */
export function OpenBadge({
  hours,
  staticText = 'See opening hours',
}: {
  hours: readonly OpeningHours[];
  staticText?: string;
}) {
  const [label, setLabel] = useState(staticText);

  useEffect(() => {
    const update = () => setLabel(openingLabel(hours, site.timeZone));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [hours]);

  return <span>{label}</span>;
}
