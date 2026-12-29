import { z } from 'zod';

export const createEventSchema = z.object({
  title: z.string().trim().min(1).max(200),
  description: z.string().trim().max(5000).optional(),
});

export type CreateEvent = z.infer<typeof createEventSchema>;
