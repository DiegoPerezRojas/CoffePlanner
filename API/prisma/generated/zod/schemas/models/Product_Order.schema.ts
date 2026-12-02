import * as z from 'zod';

export const Product_OrderSchema = z.object({
  id: z.number().int(),
  product_id: z.number().int(),
  order_id: z.number().int(),
  quantity: z.number().int(),
});

export type Product_OrderType = z.infer<typeof Product_OrderSchema>;
