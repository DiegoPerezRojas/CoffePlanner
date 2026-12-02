import * as z from 'zod';

export const PaymentStateSchema = z.enum(['PENDING', 'COMPLETED', 'FAILED', 'CANCELLED'])

export type PaymentState = z.infer<typeof PaymentStateSchema>;