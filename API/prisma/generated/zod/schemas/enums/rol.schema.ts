import * as z from 'zod';

export const rolSchema = z.enum(['CLIENTE', 'ADMIN'])

export type rol = z.infer<typeof rolSchema>;