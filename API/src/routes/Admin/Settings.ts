
import type { FastifySchema } from "fastify";
import { z } from "zod";
import { ResponseErrorsSchema } from "../../utils/utils.js";

const SettingsSchema = z.object({
    id: z.number().int(),
    businessName: z.string(),
    preparationTimeMinutes: z.number().int(),
    openingTime: z.string(),
    closingTime: z.string(),
    minimumOrderAmount: z.number().int(),
    acceptingOrders: z.boolean(),
    updatedAt: z.date()
});

const UpdateSettingsReqSchema = z.object({
    businessName: z.string().min(1).max(100).optional(),
    preparationTimeMinutes: z.number().int().positive().optional(),
    openingTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/).optional(),
    closingTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/).optional(),
    minimumOrderAmount: z.number().int().nonnegative().optional(),
    acceptingOrders: z.boolean().optional()
}).refine(
    (data) => Object.keys(data).length > 0,
    { message: "Debes indicar al menos un campo para modificar" }
);

export default function Router_Admin_Setting(app: MyFastifyInstance, _opts: unknown): void {
    const routeSchema: FastifySchema = {
        tags: ["Admin - Settings"]
    };

    // Obtener configuración
    app.route({
        method: "GET",
        url: "/admin/settings",
        preHandler: app.jwtValid_Admin,
        schema: {
            ...routeSchema,
            description: "Obtiene la configuración general del establecimiento",
            response: {
                200: SettingsSchema
            }
        },
        handler: async (_req, res) => {
            const settings = await app.db.settings.upsert({
                where: { id: 1 },
                update: {},
                create: {}
            });

            return res.code(200).send(settings);
        }
    });

    // Modificar configuración
    app.route({
        method: "PATCH",
        url: "/admin/settings",
        preHandler: app.jwtValid_Admin,
        schema: {
            ...routeSchema,
            description: "Modifica la configuración general del establecimiento",
            body: UpdateSettingsReqSchema,
            response: {
                200: SettingsSchema,
                404: ResponseErrorsSchema("SETTINGS_NOT_FOUND")
            }
        },
        handler: async (req, res) => {
            const settings = await app.db.settings.upsert({
                where: { id: 1 },
                update: req.body,
                create: req.body
            });

            return res.code(200).send(settings);
        }
    });
}
