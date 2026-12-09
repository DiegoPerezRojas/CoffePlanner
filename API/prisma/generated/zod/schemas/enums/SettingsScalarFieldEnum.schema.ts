import * as z from 'zod';

export const SettingsScalarFieldEnumSchema = z.enum(['id', 'businessName', 'preparationTimeMinutes', 'minimumOrderAmount', 'acceptingOrders', 'updatedAt'])

export type SettingsScalarFieldEnum = z.infer<typeof SettingsScalarFieldEnumSchema>;