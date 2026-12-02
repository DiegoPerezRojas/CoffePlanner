import * as z from 'zod';

export const categorySchema = z.enum(['CAFES', 'INFUSIONES', 'REPOSTERIA', 'GALLETAS'])

export type category = z.infer<typeof categorySchema>;