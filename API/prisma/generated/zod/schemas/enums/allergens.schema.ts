import * as z from 'zod';

export const allergensSchema = z.enum(['GLUTEN', 'HUEVO', 'PESCADO'])

export type allergens = z.infer<typeof allergensSchema>;