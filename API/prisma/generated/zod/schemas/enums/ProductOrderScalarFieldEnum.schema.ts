import * as z from 'zod';

export const ProductOrderScalarFieldEnumSchema = z.enum(['id', 'product_id', 'order_id', 'quantity'])

export type ProductOrderScalarFieldEnum = z.infer<typeof ProductOrderScalarFieldEnumSchema>;