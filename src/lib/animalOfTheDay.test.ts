import { expect, it } from 'vitest';
import { animalOfTheDay } from './animalOfTheDay';

it('changes the animal the next day', () => {
  const animals = ['lynx', 'otter'];

  expect(animalOfTheDay(animals, '2026-12-01')).not.toBe(animalOfTheDay(animals, '2026-12-02'));
});
