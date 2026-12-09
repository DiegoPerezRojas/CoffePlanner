import * as z from 'zod';
import { OrderState } from '../../prisma/generated/prisma/enums.js';

const OrderSchema = z.object({
  id: z.number().int(),
  client_id: z.number().int(),
  startDate: z.date(),
  pickupDate: z.date(),
  state: z.enum(OrderState),
  totalPrice: z.number().int(),
});

const OrderParamsSchema = z.object({
    id: z.coerce.number().int().positive()
});


export{
    OrderSchema,
    OrderParamsSchema
}
export type OrderType = z.infer<typeof OrderSchema>;