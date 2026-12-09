import * as z from 'zod';

export const PasswordResetTokenSchema = z.object({
  id: z.number().int(),
  tokenHash: z.string(),
  userId: z.number().int(),
  expiresAt: z.date(),
  usedAt: z.date().nullish(),
  createdAt: z.date(),
});

export type PasswordResetTokenType = z.infer<typeof PasswordResetTokenSchema>;
