import { z } from 'zod';

export const reportSchema = z.object({
  animal: z.string().trim().min(1, 'Tell us which animal it is'),
  place: z.string().trim().min(1, 'Tell us where you saw it'),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{7,20}$/, 'Enter a phone number, for example 912 345 678')
    .regex(/(\d\D*){7}/, 'Enter a phone number, for example 912 345 678'),
});

export type Report = z.infer<typeof reportSchema>;
