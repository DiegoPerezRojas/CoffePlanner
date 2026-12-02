import * as z from 'zod';

export const PaymentScalarFieldEnumSchema = z.enum(['id', 'order_id', 'totalPrice', 'supplier', 'externalReference', 'state', 'createdAt', 'paidAt'])

export type PaymentScalarFieldEnum = z.infer<typeof PaymentScalarFieldEnumSchema>;