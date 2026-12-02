import * as z from 'zod';
import { OrderStateSchema } from '../enums/OrderState.schema';

export const OrderSchema = z.object({
  id: z.number().int(),
  client_id: z.number().int(),
  startDate: z.date(),
  pickupDate: z.date(),
  state: OrderStateSchema,
  totalPrice: z.number().int(),
});

export type OrderType = z.infer<typeof OrderSchema>;
