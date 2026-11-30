import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DAYS, openingLabel, parseOpeningHours, validateHours, type OpeningHours } from '../lib/hours.ts';

const sampleHours: OpeningHours[] = DAYS.map(day =>
  day === 'Monday' ? { day } : { day, opens: '09:00', closes: '17:00' },
);
const atSample = (date: string, zone = 'America/New_York') => openingLabel(sampleHours, zone, new Date(date));
const hireOfficeHours = parseOpeningHours('Mo-Fr 08:30–17:30; Sa 09:00–13:00');
const atYard = (date: string) => openingLabel(hireOfficeHours, 'Europe/London', new Date(date));

test('opening inclusive, closing exclusive; business zone wins over visitor zone', () => {
  assert.equal(atSample('2026-11-17T13:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(atSample('2026-11-17T14:00:00Z'), 'Open now · until 17:00');
  assert.equal(atSample('2026-11-17T22:00:00Z'), 'Closed · opens Wednesday at 09:00');
  assert.equal(atSample('2026-11-17T14:00:00Z', 'Asia/Tokyo'), 'Closed · opens Wednesday at 09:00');
});

test('closed weekdays and week wrap find the next service', () => {
  assert.equal(atSample('2026-11-16T18:00:00Z'), 'Closed · opens Tuesday at 09:00');
  assert.equal(atSample('2026-11-15T23:00:00Z'), 'Closed · opens Tuesday at 09:00');
  assert.equal(openingLabel(DAYS.map(day => ({ day })), 'UTC'), 'Closed · see opening hours');
});

test('missing/invalid zones stay neutral and DST changes preserve local service times', () => {
  assert.equal(atSample('2026-11-17T14:00:00Z', ''), 'See opening hours');
  assert.equal(atSample('2026-11-17T14:00:00Z', 'Mars/Base'), 'See opening hours');
  assert.equal(atSample('2026-03-08T12:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(atSample('2026-03-08T13:00:00Z'), 'Open now · until 17:00');
  assert.equal(atSample('2026-11-01T13:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(atSample('2026-11-01T14:00:00Z'), 'Open now · until 17:00');
});

test('invalid/incomplete/overnight intervals name the weekday to fix', () => {
  assert.doesNotThrow(() => validateHours(sampleHours));
  assert.doesNotThrow(() => validateHours(hireOfficeHours));
  assert.deepEqual(parseOpeningHours(''), []);
  assert.equal(openingLabel([], 'Europe/London'), 'See opening hours');
  for (const opens of ['24:00', '9:00', '18:00']) {
    assert.throws(() => validateHours(sampleHours.map(x => (x.day === 'Tuesday' ? { ...x, opens } : x))), /Tuesday/);
  }
  assert.throws(() => validateHours(sampleHours.slice(1)), /Monday/);
  assert.throws(
    () => validateHours(sampleHours.map(x => (x.day === 'Tuesday' ? { ...x, closes: undefined } : x))),
    /Tuesday/,
  );
});

test('Parsed hire office hours: Monday 08:30, Friday 17:30, Sunday closed, and UK DST Saturday boundaries', () => {
  // Monday 2026-06-08 in BST (UTC+1): 08:30 local = 07:30Z
  assert.equal(atYard('2026-06-08T07:29:00Z'), 'Closed · opens today at 08:30');
  assert.equal(atYard('2026-06-08T07:30:00Z'), 'Open now · until 17:30');

  // Friday 2026-06-12 in BST (UTC+1): 17:29 open, 17:30 closed -> opens Saturday at 09:00
  assert.equal(atYard('2026-06-12T16:29:00Z'), 'Open now · until 17:30');
  assert.equal(atYard('2026-06-12T16:30:00Z'), 'Closed · opens Saturday at 09:00');

  // Sunday 2026-06-14 closed all day -> opens Monday at 08:30
  assert.equal(atYard('2026-06-14T10:00:00Z'), 'Closed · opens Monday at 08:30');

  // Late-March UK clock change (clocks spring forward Sun 29 Mar 2026)
  // Saturday 28 Mar 2026 (GMT, UTC+0): 12:59 open, 13:00 closed
  assert.equal(atYard('2026-03-28T12:59:00Z'), 'Open now · until 13:00');
  assert.equal(atYard('2026-03-28T13:00:00Z'), 'Closed · opens Monday at 08:30');
  // Saturday 4 Apr 2026 (BST, UTC+1): 12:59 local = 11:59Z, 13:00 local = 12:00Z
  assert.equal(atYard('2026-04-04T11:59:00Z'), 'Open now · until 13:00');
  assert.equal(atYard('2026-04-04T12:00:00Z'), 'Closed · opens Monday at 08:30');

  // Late-October UK clock change (clocks fall back Sun 25 Oct 2026)
  // Saturday 24 Oct 2026 (BST, UTC+1): 12:59 local = 11:59Z, 13:00 local = 12:00Z
  assert.equal(atYard('2026-10-24T11:59:00Z'), 'Open now · until 13:00');
  assert.equal(atYard('2026-10-24T12:00:00Z'), 'Closed · opens Monday at 08:30');
  // Saturday 31 Oct 2026 (GMT, UTC+0): 12:59 local = 12:59Z, 13:00 local = 13:00Z
  assert.equal(atYard('2026-10-31T12:59:00Z'), 'Open now · until 13:00');
  assert.equal(atYard('2026-10-31T13:00:00Z'), 'Closed · opens Monday at 08:30');
});
