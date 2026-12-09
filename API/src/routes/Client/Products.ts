import { z } from "zod";
import type { FastifySchema } from "fastify";
import { ResponseErrorsSchema } from "../../utils/utils.js";
import { ProductParamsSchema, ProductsResSchema } from "../../schemas/Product.schema.js";


export default function Router_Cliente_Product(
    app: MyFastifyInstance,
    _opts: unknown
): void {

    const routeSchema: FastifySchema = {
        tags: ["Products"]
    };


    app.route({
        method: "GET",
        url: "/products",
        schema: {
            ...routeSchema,
            description: "Obtiene todos los productos disponibles",
            response: {
                200: z.array(ProductsResSchema)
            }
        },
        handler: async (_req, res) => {

            const products = await app.db.product.findMany({
                where: {
                    active: true
                },
                orderBy: {
                    name: "asc"
                }
            });

            return res.code(200).send(products);
        }
    });

    // GET /products/:id
    // Obtener un producto concreto
    app.route({
        method: "GET",
        url: "/products/:id",
        schema: {
            ...routeSchema,
            description: "Obtiene los detalles de un producto",
            params: ProductParamsSchema,
            response: {
                200: ProductsResSchema,
                404: ResponseErrorsSchema("PRODUCT_NOT_FOUND")
            }
        },
        handler: async (req, res) => {

            const { id } = req.params;

            const product = await app.db.product.findFirst({
                where: {
                    id,
                    active: true
                }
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
}