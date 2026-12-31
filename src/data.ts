import type { Trail } from './lib/trailStatus';

export const trails: Trail[] = [
  { name: 'Old Oak', km: 3 },
  { name: 'River Path', km: 5, closed: { from: '03-01', to: '06-30', reason: 'Birds are nesting' } },
  { name: 'The Ridge', km: 9, closed: { from: '11-01', to: '12-31', reason: 'Storm season' } },
];

export const animals = [
  { name: 'Lynx', fact: 'Its ear tufts are about four centimetres long.' },
  { name: 'Otter', fact: 'It closes its ears and nose under water.' },
  { name: 'Barn owl', fact: 'It can find a mouse in the dark by sound.' },
];

export const ranger = {
  firstName: 'Ada',
  lastName: 'Moss',
  photoUrl: '/ada-moss.jpg',
};
