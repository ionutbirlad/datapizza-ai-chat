import { z } from 'zod';

export const loginSchema = z.object({
  userId: z
    .string()
    .min(1, 'User ID obbligatorio')
    .max(30, 'User ID troppo lungo')
    .regex(/^[a-zA-Z0-9-_]+$/, 'Caratteri non validi'),
});

export type LoginFormData = z.infer<typeof loginSchema>;
