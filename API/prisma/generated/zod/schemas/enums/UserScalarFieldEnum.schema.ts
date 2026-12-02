import * as z from 'zod';

export const UserScalarFieldEnumSchema = z.enum(['id', 'email', 'username', 'password', 'rol', 'active', 'purse'])

export type UserScalarFieldEnum = z.infer<typeof UserScalarFieldEnumSchema>;