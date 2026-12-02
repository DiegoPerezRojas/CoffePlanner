import * as z from 'zod';

export const OrderScalarFieldEnumSchema = z.enum(['id', 'client_id', 'startDate', 'pickupDate', 'state', 'totalPrice'])

export type OrderScalarFieldEnum = z.infer<typeof OrderScalarFieldEnumSchema>;