
import type { FastifySchema } from "fastify";
import { z } from "zod";
import { OrderState } from "../../../prisma/generated/prisma/enums.js";
import { ResponseErrorsSchema } from "../../utils/utils.js";
import { OrderSchema, OrderParamsSchema } from "../../schemas/Order.schema.js";

export default function Router_Admin_Order(app: MyFastifyInstance, _opts: unknown): void {
    const routeSchema: FastifySchema = {
        tags: ["Admin - Orders"]
    }

    app.route({
        method: "GET",
        url: "/admin/orders",
        schema: {
            ...routeSchema,
            description: "Obtiene todos los pedidos",
            response: {
                200: z.array(OrderSchema)
            }
        },
        handler: async (_req, res) => {
            const orders = await app.db.order.findMany({
                orderBy: {
                    startDate: "desc"
                }
            });

            return res.code(200).send(orders);
        }
    });

    // Obtener un pedido por ID
    app.route({
        method: "GET",
        url: "/admin/orders/:id",
        schema: {
            ...routeSchema,
            description: "Obtiene un pedido por su ID",
            params: OrderParamsSchema,
            response: {
                200: OrderSchema,
                404: ResponseErrorsSchema("ORDER_NOT_FOUND")
            }
        },
        handler: async (req, res) => {
            const { id } = req.params;

            const order = await app.db.order.findUnique({
                where: { id }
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

    // Obtener los pedidos del día
    app.route({
        method: "GET",
        url: "/admin/orders/today",
        schema: {
            ...routeSchema,
            description: "Obtiene los pedidos del día actual",
            response: {
                200: z.array(OrderSchema)
            }
        },
        handler: async (_req, res) => {
            const now = new Date();

            const startOfDay = new Date(now);
            startOfDay.setHours(0, 0, 0, 0);

            const endOfDay = new Date(now);
            endOfDay.setHours(23, 59, 59, 999);

            const orders = await app.db.order.findMany({
                where: {
                    startDate: {
                        gte: startOfDay,
                        lte: endOfDay
                    }
                },
                orderBy: {
                    startDate: "asc"
                }
            });

            return res.code(200).send(orders);
        }
    });

    // Cambiar el estado de un pedido
    app.route({
        method: "PATCH",
        url: "/admin/orders/:id/status",
        schema: {
            ...routeSchema,
            description: "Modifica el estado de un pedido",
            params: OrderParamsSchema,
            body: z.object({
                state: z.enum(OrderState)
            }),
            response: {
                200: OrderSchema,
                404: ResponseErrorsSchema("ORDER_NOT_FOUND")
            }
        },
        handler: async (req, res) => {
            const { id } = req.params;
            const { state } = req.body;

            const orderExists = await app.db.order.findUnique({
                where: { id },
                select: { id: true }
            });

            if (!orderExists) {
                return res.code(404).send({
                    messageKey: "ORDER_NOT_FOUND",
                    message: "No se ha encontrado el pedido"
                });
            }

            const order = await app.db.order.update({
                where: { id },
                data: { state }
            });

            return res.code(200).send(order);
        }
    });
}