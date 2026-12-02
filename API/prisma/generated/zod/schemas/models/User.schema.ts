import * as z from 'zod';
import { rolSchema } from '../enums/rol.schema';

export const UserSchema = z.object({
  id: z.number().int(),
  email: z.string(),
  username: z.string(),
  password: z.string(),
  rol: rolSchema,
  active: z.boolean(),
  purse: z.number().int(),
});

export type UserType = z.infer<typeof UserSchema>;
