import { createServerFn } from '@tanstack/react-start';
import { reportSchema } from './reportSchema';

// The preserve is made up, so the report is checked and then dropped.
export const sendReport = createServerFn({ method: 'POST' })
  .validator(reportSchema)
  .handler(async () => ({ ok: true }));
