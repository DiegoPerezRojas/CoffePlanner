import z from "zod";
import { allergens, category } from "../../prisma/generated/prisma/enums.js";

const ProductParamsSchema = z.object({
    id: z.coerce.number().int().positive()
});

const ProductSchema = z.object({
    id: z.number().int(),
    name: z.string(),
    price: z.number().int(),
    image: z.string().nullish(),
    description: z.string(),
    available: z.boolean(),
    stock: z.number().int().nullish(),
    category: z.enum(category),
    alergenos: z.enum(allergens),
});
const CreateProductReqSchema = z.object({
    name: z.string().min(1).max(100),
    price: z.number().int().nonnegative(),
    image: z.string().nullish(),
    description: z.string(),
    stock: z.number().int().nonnegative().nullish(),
    category: z.enum(category),
    alergenos: z.enum(allergens)
});
const UpdateProductReqSchema = z.object({
    name: z.string().min(1).max(100).optional(),
    price: z.number().int().nonnegative().optional(),
    image: z.string().nullish(),
    description: z.string().optional(),
    stock: z.number().int().nonnegative().nullish(),
    category: z.enum(category).optional(),
    alergenos: z.enum(allergens).optional()
}).refine(
    (data) => Object.keys(data).length > 0,
    { message: "Debes indicar al menos un campo para modificar" }
);

const ProductsResSchema = ProductSchema.omit({ stock: true })
export {
    ProductParamsSchema,
    ProductsResSchema,
    CreateProductReqSchema,
    UpdateProductReqSchema,
    ProductSchema
}

export type ProductType = z.infer<typeof ProductSchema>;