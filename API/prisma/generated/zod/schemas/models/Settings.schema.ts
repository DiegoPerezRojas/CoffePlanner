import * as z from 'zod';

export const SettingsSchema = z.object({
  id: z.number().int(),
  businessName: z.string().default("CoffeePlanner"),
  preparationTimeMinutes: z.number().int().default(10),
  minimumOrderAmount: z.number().int(),
  acceptingOrders: z.boolean().default(true),
  updatedAt: z.date(),
});

export type SettingsType = z.infer<typeof SettingsSchema>;
