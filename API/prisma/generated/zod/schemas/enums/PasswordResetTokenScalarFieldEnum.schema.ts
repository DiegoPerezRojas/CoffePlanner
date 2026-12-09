import * as z from 'zod';

export const PasswordResetTokenScalarFieldEnumSchema = z.enum(['id', 'tokenHash', 'userId', 'expiresAt', 'usedAt', 'createdAt'])

export type PasswordResetTokenScalarFieldEnum = z.infer<typeof PasswordResetTokenScalarFieldEnumSchema>;