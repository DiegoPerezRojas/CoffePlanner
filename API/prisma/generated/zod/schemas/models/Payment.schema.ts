import * as z from 'zod';
import { PaymentStateSchema } from '../enums/PaymentState.schema';

export const PaymentSchema = z.object({
  id: z.number().int(),
  order_id: z.number().int(),
  totalPrice: z.number().int(),
  supplier: z.string().nullish(),
  externalReference: z.string().nullish(),
  state: PaymentStateSchema,
  createdAt: z.date(),
  paidAt: z.date().nullish(),
});

export type PaymentType = z.infer<typeof PaymentSchema>;
