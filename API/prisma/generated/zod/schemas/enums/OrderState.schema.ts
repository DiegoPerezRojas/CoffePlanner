import * as z from 'zod';

export const OrderStateSchema = z.enum(['PENDIENTE', 'PREPARANDO', 'LISTO', 'ENTREGADO', 'CANCELADO'])

export type OrderState = z.infer<typeof OrderStateSchema>;