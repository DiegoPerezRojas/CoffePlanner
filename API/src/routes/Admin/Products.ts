import type { FastifySchema } from "fastify";
import { z } from "zod";
import { ResponseErrorsSchema } from "../../utils/utils.js";
import { ProductSchema, ProductsResSchema, CreateProductReqSchema, UpdateProductReqSchema, ProductParamsSchema } from "../../schemas/Product.schema.js";

export default function Router_Admin_Product(app: MyFastifyInstance, _opts: unknown): void {
    const routeSchema: FastifySchema = {
        tags: ["Admin - Products"]
    };

    // Listar todos los productos
    app.route({
        method: "GET",
        url: "/admin/products",
        schema: {
            ...routeSchema,
            description: "Obtiene todos los productos",
            response: {
                200: z.array(ProductsResSchema)
            }
        },
        handler: async (_req, res) => {
            const products = await app.db.product.findMany({
                orderBy: {
                    name: "asc"
                }
            });

            return res.code(200).send(products);
        }
    });

    // Obtener un producto por ID
    app.route({
        method: "GET",
        url: "/admin/products/:id",
        schema: {
            ...routeSchema,
            description: "Obtiene un producto por su ID",
            params: ProductParamsSchema,
            response: {
                200: ProductsResSchema,
                404: ResponseErrorsSchema("PRODUCT_NOT_FOUND")
            }
        },
        handler: async (req, res) => {
            const { id } = req.params;

            const product = await app.db.product.findUnique({
                where: { id }
            });

            if (!product) {
                return res.code(404).send({
                    messageKey: "PRODUCT_NOT_FOUND",
                    message: "No se ha encontrado el producto"
                });
            }

            return res.code(200).send(product);
        }
    });

    // Crear un producto
    app.route({
        method: "POST",
        url: "/admin/products",
        schema: {
            ...routeSchema,
            description: "Crea un producto",
            body: CreateProductReqSchema,
            response: {
                201: ProductSchema
            }
        },
        handler: async (req, res) => {
            const {
                name,
                price,
                image,
                description,
                stock,
                category,
                alergenos
            } = req.body;

            const product = await app.db.product.create({
                data: {
                    name,
                    price,
                    image: image ?? null,
                    description,
                    available: true,
                    stock: stock ?? null,
                    category,
                    alergenos
                }
            });

            return res.code(201).send(product);
        }
    });

    // Modificar un producto
    app.route({
        method: "PATCH",
        url: "/admin/products/:id",
        schema: {
            ...routeSchema,
            description: "Modifica los datos de un producto",
            params: ProductParamsSchema,
            body: UpdateProductReqSchema,
            response: {
                200: ProductSchema,
                404: ResponseErrorsSchema("PRODUCT_NOT_FOUND")
            }
        },
        handler: async (req, res) => {
            const { id } = req.params;

            const productExists = await app.db.product.findUnique({
                where: { id },
                select: { id: true }
            });

            if (!productExists) {
                return res.code(404).send({
                    messageKey: "PRODUCT_NOT_FOUND",
                    message: "No se ha encontrado el producto"
                });
            }

            const product = await app.db.product.update({
                where: { id },
                data: req.body
            });

            return res.code(200).send(product);
        }
    });

    // Cambiar disponibilidad de un producto
    app.route({
        method: "PATCH",
        url: "/admin/products/:id/available",
        schema: {
            ...routeSchema,
            description: "Activa o desactiva la disponibilidad de un producto",
            params: ProductParamsSchema,
            body: z.object({
                available: z.boolean()
            }),
            response: {
                200: ProductSchema,
                404: ResponseErrorsSchema("PRODUCT_NOT_FOUND")
            }
        },
        handler: async (req, res) => {
            const { id } = req.params;
            const { available } = req.body;

            const productExists = await app.db.product.findUnique({
                where: { id },
                select: { id: true }
            });

            if (!productExists) {
                return res.code(404).send({
                    messageKey: "PRODUCT_NOT_FOUND",
                    message: "No se ha encontrado el producto"
                });
            }

            const product = await app.db.product.update({
                where: { id },
                data: { available }
            });

            return res.code(200).send(product);
        }
    });

}