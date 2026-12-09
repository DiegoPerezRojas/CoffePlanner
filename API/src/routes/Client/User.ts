import type { FastifySchema } from "fastify";
import { z } from "zod";
import bcrypt from "bcrypt";
import { ResponseErrorsSchema } from "../../utils/utils.js";

import { UpdatePasswordReqSchema, UpdateUserReqSchema, UserSchema } from "../../schemas/Auth.schema.js";

export default function Router_Client_User(app: MyFastifyInstance, _opts: unknown): void {
    const routeSchema: FastifySchema = {
        tags: ["Users"]
    };

    // Obtener los datos del usuario autenticado
    app.route({
        method: "GET",
        url: "/me",
        schema: {
            ...routeSchema,
            description: "Obtiene los datos del usuario autenticado",
            response: {
                200: UserSchema,
                404: ResponseErrorsSchema("USER_NOT_FOUND")
            }
        },
        handler: async (req, res) => {
            const idUsuario = req.caller.idUsuario;

            const user = await app.db.user.findUnique({
                where: {
                    id: idUsuario
                },
                select: {
                    id: true,
                    email: true,
                    username: true,
                    rol: true,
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

    // Modificar el nombre de usuario
    app.route({
        method: "PATCH",
        url: "/me",
        schema: {
            ...routeSchema,
            description: "Modifica los datos del usuario autenticado",
            body: UpdateUserReqSchema,
            response: {
                200: UserSchema,
                404: ResponseErrorsSchema("USER_NOT_FOUND")
            }
        },
        handler: async (req, res) => {
            const idUsuario = req.caller.idUsuario;
            const { username } = req.body;

            const user = await app.db.user.update({
                where: {
                    id: idUsuario
                },
                data: {
                    username
                },
                select: {
                    id: true,
                    email: true,
                    username: true,
                    rol: true,
                    purse: true
                }
            });

            return res.code(200).send(user);
        }
    });

    // Cambiar la contraseña
    app.route({
        method: "PATCH",
        url: "/me/password",
        schema: {
            ...routeSchema,
            description: "Cambia la contraseña del usuario autenticado",
            body: UpdatePasswordReqSchema,
            response: {
                200: z.object({
                    message: z.string()
                }),
                401: ResponseErrorsSchema("INVALID_PASSWORD")
            }
        },
        handler: async (req, res) => {
            const idUsuario = req.caller.idUsuario;
            const { currentPassword, newPassword } = req.body;

            const user = await app.db.user.findUnique({
                where: {
                    id: idUsuario
                },
                select: {
                    id: true,
                    password: true
                }
            });

            if (!user) {
                return res.code(401).send({
                    messageKey: "INVALID_PASSWORD",
                    message: "No se ha podido verificar la contraseña"
                });
            }

            const passwordCorrect = await bcrypt.compare(
                currentPassword,
                user.password
            );

            if (!passwordCorrect) {
                return res.code(401).send({
                    messageKey: "INVALID_PASSWORD",
                    message: "La contraseña actual no es correcta"
                });
            }

            const passwordHash = await bcrypt.hash(newPassword, 12);

            await app.db.user.update({
                where: {
                    id: idUsuario
                },
                data: {
                    password: passwordHash
                }
            });

            return res.code(200).send({
                message: "Contraseña actualizada correctamente"
            });
        }
    });
}