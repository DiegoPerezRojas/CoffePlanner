import type { FastifySchema } from "fastify";
import { z } from "zod";

import { ResponseErrorsSchema } from "../../utils/utils.js";
import { OrderParamsSchema, OrderSchema } from "../../schemas/Order.schema.js";


export default function Router_Client_Order(
    app: MyFastifyInstance,
    _opts: unknown
): void {

    const routeSchema: FastifySchema = {
        tags: ["Orders"]
    };

    app.route({
        method: "GET",
        url: "/orders",
        schema: {
            ...routeSchema,
            description: "Obtiene los pedidos del usuario autenticado",
            response: {
                200: z.array(OrderSchema)
            }
        },
        handler: async (req, res) => {

            const idUsuario = req.caller.idUsuario;

            const orders = await app.db.order.findMany({
                where: {
                    client_id: idUsuario
                },
                orderBy: {
                    startDate: "desc"
                }
            });

            return res.code(200).send(orders);
        }
    });

    // GET /orders/:id
    // Obtener un pedido concreto
    app.route({
        method: "GET",
        url: "/orders/:id",
        schema: {
            ...routeSchema,
            description: "Obtiene los detalles de un pedido",
            params: OrderParamsSchema,
            response: {
                200: OrderSchema,
                404: ResponseErrorsSchema("ORDER_NOT_FOUND")
            }
        },
        handler: async (req, res) => {

            const { id } = req.params;
            const idUsuario = req.caller.idUsuario;

            const order = await app.db.order.findFirst({
                where: {
                    id,
                    client_id: idUsuario
                }
            });

            if (!order) {
                return res.code(404).send({
                    messageKey: "ORDER_NOT_FOUND",
                    message: "No se ha encontrado el pedido"
                });
            }

            return res.code(200).send(order);
        }
    });
}