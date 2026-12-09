import * as z from 'zod';
import { PaymentState } from '../../prisma/generated/prisma/enums.js';


const PaymentSchema = z.object({
  id: z.number().int(),
  order_id: z.number().int(),
  totalPrice: z.number().int(),
  supplier: z.string().nullish(),
  externalReference: z.string().nullish(),
  state: z.enum(PaymentState),
  createdAt: z.date(),
  paidAt: z.date().nullish(),
});

export{
    PaymentSchema
}

export type PaymentType = z.infer<typeof PaymentSchema>;