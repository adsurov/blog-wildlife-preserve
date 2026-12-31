import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { AnimalOfTheDay } from './AnimalOfTheDay';

it('shows the animal and a fact about it', () => {
  render(<AnimalOfTheDay animal={{ name: 'Otter', fact: 'It closes its ears under water.' }} />);

  expect(screen.getByRole('heading', { name: 'Otter' })).toBeVisible();
  expect(screen.getByText('It closes its ears under water.')).toBeVisible();
});
