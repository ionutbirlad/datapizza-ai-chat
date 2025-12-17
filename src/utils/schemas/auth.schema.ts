import { z } from 'zod';

export const loginSchema = z.object({
  user_id: z
    .string()
    .trim()
    .min(1, 'User ID richiesto')
    .max(100, 'Max 100 caratteri')
    .regex(/^[A-Za-z0-9_-]+$/, 'Solo lettere, numeri, - e _'),
});

export type LoginInput = z.infer<typeof loginSchema>;
