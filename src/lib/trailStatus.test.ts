import { expect, it } from 'vitest';
import { trailStatus } from './trailStatus';

const trail = {
  name: 'River Path',
  km: 5,
  closed: { from: '03-01', to: '06-30', reason: 'Birds are nesting' },
};

it.each([
  ['2026-02-28', 'Open'],
  ['2026-03-01', 'Closed. Birds are nesting'],
  ['2026-06-30', 'Closed. Birds are nesting'],
  ['2026-07-01', 'Open'],
])('on %s the trail is: %s', (date, status) => {
  expect(trailStatus(trail, date)).toBe(status);
});
