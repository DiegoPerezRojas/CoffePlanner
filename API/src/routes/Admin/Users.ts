
import type { FastifySchema } from "fastify";
import { z } from "zod";
import { rol } from "../../../prisma/generated/prisma/enums.js";
import { ResponseErrorsSchema } from "../../utils/utils.js";
import { UserSchema, UserParamsSchema, UpdateUserReqSchema } from "../../schemas/Auth.schema.js";

export default function Router_Admin_User(app: MyFastifyInstance, _opts: unknown): void {
    const routeSchema: FastifySchema = {
        tags: ["Admin - Users"]
    };

    // Listar usuarios
    app.route({
        method: "GET",
        url: "/admin/users",
        schema: {
            ...routeSchema,
            description: "Obtiene todos los usuarios",
            response: {
                200: z.array(UserSchema)
            }
        },
        handler: async (_req, res) => {
            const users = await app.db.user.findMany({
                select: {
                    id: true,
                    email: true,
                    username: true,
                    rol: true,
                    active: true,
                    purse: true
                },
                orderBy: {
                    id: "asc"
                }
            });

            return res.code(200).send(users);
        }
    });

    // Obtener un usuario
    app.route({
        method: "GET",
        url: "/admin/users/:id",
        preHandler: app.jwtValid_Admin,
        schema: {
            ...routeSchema,
            description: "Obtiene un usuario por su ID",
            params: UserParamsSchema,
            response: {
                200: UserSchema,
                404: ResponseErrorsSchema("USER_NOT_FOUND")
            }
        },
        handler: async (req, res) => {
            const { id } = req.params;

            const user = await app.db.user.findUnique({
                where: { id },
                select: {
                    id: true,
                    email: true,
                    username: true,
                    rol: true,
                    active: true,
                    purse: true
                }
            });

            if (!user) {
                return res.code(404).send({
                    messageKey: "USER_NOT_FOUND",
                    message: "No se ha encontrado el usuario"
                });
            }

            return res.code(200).send(user);
        }
    });

    // Modificar email o username
    app.route({
        method: "PATCH",
        url: "/admin/users/:id",
        schema: {
            ...routeSchema,
            description: "Modifica los datos de un usuario",
            params: UserParamsSchema,
            body: UpdateUserReqSchema,
            response: {
                200: UserSchema,
                404: ResponseErrorsSchema("USER_NOT_FOUND")
            }
        },
        handler: async (req, res) => {
            const { id } = req.params;
            const data = req.body;

            const user = await app.db.user.update({
                where: { id },
                data,
                select: {
                    id: true,
                    email: true,
                    username: true,
                    rol: true,
                    active: true,
                    purse: true
                }
            });

            return res.code(200).send(user);
        }
    });

    // Activar o desactivar usuario
    app.route({
        method: "PATCH",
        url: "/admin/users/:id/active",
        schema: {
            ...routeSchema,
            description: "Activa o desactiva la cuenta de un usuario",
            params: UserParamsSchema,
            body: z.object({
                active: z.boolean()
            }),
            response: {
                200: UserSchema,
                404: ResponseErrorsSchema("USER_NOT_FOUND")
            }
        },
        handler: async (req, res) => {
            const { id } = req.params;
            const { active } = req.body;

            const user = await app.db.user.update({
                where: { id },
                data: { active },
                select: {
                    id: true,
                    email: true,
                    username: true,
                    rol: true,
                    active: true,
                    purse: true
                }
            });

            return res.code(200).send(user);
        }
    });

    // Cambiar rol
    app.route({
        method: "PATCH",
        url: "/admin/users/:id/role",
        schema: {
            ...routeSchema,
            description: "Modifica el rol de un usuario",
            params: UserParamsSchema,
            body: z.object({
                rol: z.enum(rol)
            }),
            response: {
                200: UserSchema,
                404: ResponseErrorsSchema("USER_NOT_FOUND")
            }
        },
        handler: async (req, res) => {
            const { id } = req.params;
            const { rol: nuevoRol } = req.body;

            const user = await app.db.user.update({
                where: { id },
                data: { rol: nuevoRol },
                select: {
                    id: true,
                    email: true,
                    username: true,
                    rol: true,
                    active: true,
                    purse: true
                }
            });

            return res.code(200).send(user);
        }
    });
}