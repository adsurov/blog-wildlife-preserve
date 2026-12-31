import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { ReportForm } from './ReportForm';

async function fillAndSend() {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText('Which animal is it?'), 'Otter');
  await user.type(screen.getByLabelText('Where did you see it?'), 'River Path');
  await user.type(screen.getByLabelText('Your phone number'), '912 345 678');
  await user.click(screen.getByRole('button', { name: 'Send report' }));
}

it('sends the report', async () => {
  const onSend = vi.fn().mockResolvedValue(undefined);
  render(<ReportForm onSend={onSend} />);

  await fillAndSend();

  expect(onSend).toHaveBeenCalledWith({ animal: 'Otter', place: 'River Path', phone: '912 345 678' });
  expect(await screen.findByRole('status')).toHaveTextContent('Report sent');
});

it('tells the visitor when the report was not sent', async () => {
  const onSend = vi.fn().mockRejectedValue(new Error('No connection'));
  render(<ReportForm onSend={onSend} />);

  await fillAndSend();

  expect(await screen.findByRole('alert')).toHaveTextContent('The report was not sent');
});

it('asks for the missing answers and sends nothing', async () => {
  const onSend = vi.fn();
  render(<ReportForm onSend={onSend} />);

  const user = userEvent.setup();
  await user.click(screen.getByRole('button', { name: 'Send report' }));

  expect(screen.getByLabelText('Which animal is it?')).toHaveAccessibleDescription('Tell us which animal it is');
  expect(screen.getByLabelText('Where did you see it?')).toHaveAccessibleDescription('Tell us where you saw it');
  expect(screen.getByLabelText('Your phone number')).toHaveAccessibleDescription(
    'Enter a phone number, for example 912 345 678',
  );
  expect(onSend).not.toHaveBeenCalled();
});
