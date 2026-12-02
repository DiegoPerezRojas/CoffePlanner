import * as z from 'zod';
import { allergensSchema } from '../enums/allergens.schema';
import { categorySchema } from '../enums/category.schema';

export const ProductSchema = z.object({
  id: z.number().int(),
  name: z.string(),
  price: z.number().int(),
  image: z.string().nullish(),
  description: z.string(),
  available: z.boolean(),
  stock: z.number().int().nullish(),
  category: categorySchema,
  alergenos: allergensSchema,
});

export type ProductType = z.infer<typeof ProductSchema>;
