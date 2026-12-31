import { type SubmitEvent, useState } from 'react';
import { z } from 'zod';
import { type Report, reportSchema } from '../report/reportSchema';
import { Field } from './Field';

type Props = { onSend: (report: Report) => Promise<unknown> };
type Errors = Partial<Record<keyof Report, string[]>>;

export function ReportForm({ onSend }: Props) {
  const [status, setStatus] = useState<'ready' | 'sending' | 'sent' | 'failed'>('ready');
  const [errors, setErrors] = useState<Errors>({});

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const result = reportSchema.safeParse(Object.fromEntries(new FormData(form)));

    if (!result.success) {
      const { fieldErrors } = z.flattenError(result.error);
      setErrors(fieldErrors);
      setStatus('ready');
      form.querySelector<HTMLInputElement>(`[name="${Object.keys(fieldErrors)[0]}"]`)?.focus();
      return;
    }

    setErrors({});
    setStatus('sending');
    try {
      await onSend(result.data);
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  }

  if (status === 'sent') {
    return (
      <p role="status" className="text-2xl font-bold">
        Report sent. Stay away from the animal and keep your phone on.
      </p>
    );
  }

  return (
    <form method="post" onSubmit={handleSubmit} aria-labelledby="report-title" noValidate className="grid gap-6">
      <Field name="animal" label="Which animal is it?" error={errors.animal?.[0]} />
      <Field name="place" label="Where did you see it?" error={errors.place?.[0]} />
      <Field name="phone" label="Your phone number" type="tel" autoComplete="tel" error={errors.phone?.[0]} />
      {status === 'failed' && (
        <p role="alert" className="justify-self-start bg-ink px-3 py-1 font-bold">
          The report was not sent. Try again or tell a ranger at the gate.
        </p>
      )}
      <button
        type="submit"
        disabled={status === 'sending'}
        className="min-h-14 cursor-pointer bg-ink px-5 font-bold uppercase underline-offset-4 hover:underline disabled:opacity-60"
      >
        {status === 'sending' ? 'Sending' : 'Send report'}
      </button>
    </form>
  );
}
