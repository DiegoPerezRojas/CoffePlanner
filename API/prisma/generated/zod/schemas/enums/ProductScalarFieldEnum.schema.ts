import * as z from 'zod';

export const ProductScalarFieldEnumSchema = z.enum(['id', 'name', 'price', 'image', 'description', 'available', 'stock', 'category', 'alergenos'])

export type ProductScalarFieldEnum = z.infer<typeof ProductScalarFieldEnumSchema>;