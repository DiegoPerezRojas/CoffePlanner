
import type { FastifySchema } from "fastify";
import { z } from "zod";
import { OrderState } from "../../../prisma/generated/prisma/enums.js";

const SummaryResSchema = z.object({
    totalOrders: z.number().int(),
    totalSales: z.number().int(),
    averageTicket: z.number(),
    totalProducts: z.number().int(),
    availableProducts: z.number().int()
});

const SalesQuerySchema = z.object({
    from: z.coerce.date().optional(),
    to: z.coerce.date().optional()
});

const SalesResSchema = z.array(
    z.object({
        date: z.string(),
        orders: z.number().int(),
        sales: z.number().int()
    })
);

const OrdersResSchema = z.array(
    z.object({
        state: z.enum(OrderState),
        total: z.number().int()
    })
);

const ProductsResSchema = z.object({
    total: z.number().int(),
    available: z.number().int(),
    unavailable: z.number().int()
});

export default function Router_Admin_Report(app: MyFastifyInstance, _opts: unknown): void {
    const routeSchema: FastifySchema = {
        tags: ["Admin - Reports"]
    };

    // Resumen general
    app.route({
        method: "GET",
        url: "/admin/reports/summary",
        schema: {
            ...routeSchema,
            description: "Obtiene un resumen general del negocio",
            response: {
                200: SummaryResSchema
            }
        },
        handler: async (_req, res) => {
            const [
                totalOrders,
                sales,
                totalProducts,
                availableProducts
            ] = await Promise.all([
                app.db.order.count(),
                app.db.order.aggregate({
                    _sum: {
                        totalPrice: true
                    },
                    _avg: {
                        totalPrice: true
                    }
                }),
                app.db.product.count(),
                app.db.product.count({
                    where: {
                        available: true
                    }
                })
            ]);

            return res.code(200).send({
                totalOrders,
                totalSales: sales._sum.totalPrice ?? 0,
                averageTicket: sales._avg.totalPrice ?? 0,
                totalProducts,
                availableProducts
            });
        }
    });

    // Ventas agrupadas por día
    app.route({
        method: "GET",
        url: "/admin/reports/sales",
        schema: {
            ...routeSchema,
            description: "Obtiene las ventas agrupadas por día",
            querystring: SalesQuerySchema,
            response: {
                200: SalesResSchema
            }
        },
        handler: async (req, res) => {
            const { from, to } = req.query;

            const orders = await app.db.order.findMany({
                where: {
                    startDate: {
                        ...(from ? { gte: from } : {}),
                        ...(to ? { lte: to } : {})
                    }
                },
                select: {
                    startDate: true,
                    totalPrice: true
                },
                orderBy: {
                    startDate: "asc"
                }
            });

            const groupedSales = new Map<
                string,
                { orders: number; sales: number }
            >();

            for (const order of orders) {
                const date = order.startDate.toISOString().slice(0, 10);
                const current = groupedSales.get(date) ?? {
                    orders: 0,
                    sales: 0
                };

                current.orders += 1;
                current.sales += order.totalPrice;

                groupedSales.set(date, current);
            }

            const result = Array.from(groupedSales.entries()).map(
                ([date, values]) => ({
                    date,
                    ...values
                })
            );

            return res.code(200).send(result);
        }
    });

    // Pedidos agrupados por estado
    app.route({
        method: "GET",
        url: "/admin/reports/orders",
        schema: {
            ...routeSchema,
            description: "Obtiene el número de pedidos agrupados por estado",
            response: {
                200: OrdersResSchema
            }
        },
        handler: async (_req, res) => {
            const orders = await app.db.order.groupBy({
                by: ["state"],
                _count: {
                    id: true
                }
            });

            return res.code(200).send(
                orders.map((order: {
                    state: OrderState;
                    _count: { id: number };
                }) => ({
                    state: order.state,
                    total: order._count.id
                }))
            );
        }
    });

    // Resumen de productos
    app.route({
        method: "GET",
        url: "/admin/reports/products",
        schema: {
            ...routeSchema,
            description: "Obtiene estadísticas de disponibilidad de productos",
            response: {
                200: ProductsResSchema
            }
        },
        handler: async (_req, res) => {
            const [
                total,
                available
            ] = await Promise.all([
                app.db.product.count(),
                app.db.product.count({
                    where: {
                        available: true
                    }
                })
            ]);

            return res.code(200).send({
                total,
                available,
                unavailable: total - available
            });
        }
    });
}
