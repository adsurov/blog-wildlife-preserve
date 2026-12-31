import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { RangerCard } from './RangerCard';

const ranger = { firstName: 'Ada', lastName: 'Moss', photoUrl: '/ada-moss.jpg' };

it('shows the photo and the name', () => {
  render(<RangerCard ranger={ranger} />);

  expect(screen.getByRole('img', { name: 'Photo of Ada Moss' })).toHaveAttribute('src', '/ada-moss.jpg');
  expect(screen.getByText('Ada Moss')).toBeVisible();
});

it('shows initials when the photo fails to load', () => {
  render(<RangerCard ranger={ranger} />);

  // jsdom does not load images, so the test reports the failure itself.
  fireEvent.error(screen.getByRole('img'));

  expect(screen.getByText('AM')).toBeVisible();
});

it('shows a placeholder when there is no photo and no name', () => {
  render(<RangerCard ranger={{}} />);

  expect(screen.getByRole('img', { name: 'No photo' })).toBeVisible();
});
