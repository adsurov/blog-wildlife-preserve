import type { ComponentProps } from 'react';

type Props = ComponentProps<'input'> & { name: string; label: string; error?: string };

export function Field({ name, label, error, ...inputProps }: Props) {
  const errorId = `${name}-error`;

  return (
    <div className="grid gap-2 font-bold">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className="min-h-14 w-full bg-paper px-4 text-xl text-ink"
        {...inputProps}
      />
      {error && (
        <p id={errorId} className="justify-self-start bg-ink px-3 py-1">
          {error}
        </p>
      )}
    </div>
  );
}
