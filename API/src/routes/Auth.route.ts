
import { z } from "zod";
import { env } from "../utils/env.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import type { FastifySchema } from "fastify";

import {
    LoginResSuccessSchema,
    LoginReqBasicSchema,
    type LoginResSuccessInterface,
    type UserType,
    RegisterReqSchema,
    LoginReqRefreshTokenSchema,
    LogoutReqSchema
} from "../schemas/Auth.schema.js";

import { ResponseErrorsSchema } from "../utils/utils.js";
import { AccessTokenSchema, RefreshTokenSchema } from "../schemas/Tokens.schema.js";

export default function Router_Auth(app: MyFastifyInstance, _opts: unknown): void {
    const loginResponses = {
        200: LoginResSuccessSchema,
        401: ResponseErrorsSchema("AUTH_ERROR"),
    };

    const routeSchema: FastifySchema = {
        tags: ["Auth"],
    };

    app.route({
        method: "POST",
        url: "/login",
        schema: {
            ...routeSchema,
            description: "Intenta iniciar sesión con email y contraseña",
            body: LoginReqBasicSchema,
            response: loginResponses,
        },
        handler: async (req, res) => {
            const { email, password } = req.body;

            const user = await app.db.user.findUnique({
                where: { email }
            });

            const matches = user && user.active
                ? await bcrypt.compare(password, user.password)
                : false;

            if (!matches || !user) {
                return res.code(401).send({
                    messageKey: "AUTH_ERROR",
                    message: "Email o contraseña incorrectos",
                });
            }

            return res.code(200).send(AuthOK(user));
        }
    });

    app.route({
        method: "POST",
        url: "/register",
        schema: {
            ...routeSchema,
            description: "Registra un nuevo usuario",
            body: RegisterReqSchema,
            response: {
                201: LoginResSuccessSchema,
                409: ResponseErrorsSchema("USER_ALREADY_EXISTS"),
            },
        },
        handler: async (req, res) => {
            const { email, username, password } = req.body;

            const existingUser = await app.db.user.findUnique({
                where: { email }
            });

            if (existingUser) {
                return res.code(409).send({
                    messageKey: "USER_ALREADY_EXISTS",
                    message: "Ya existe un usuario con ese email"
                });
            }

            const hashedPassword = await bcrypt.hash(password, 12);

            const user = await app.db.user.create({
                data: {
                    email,
                    username,
                    password: hashedPassword,
                    rol: "CLIENTE",
                    active: true,
                    purse: 0
                }
            });

            return res.code(201).send(AuthOK(user));
        }
    });

    app.route({
        method: "POST",
        url: "/refresh",
        schema: {
            ...routeSchema,
            description: "Renueva los tokens de autenticación",
            body: LoginReqRefreshTokenSchema,
            response: {
                200: LoginResSuccessSchema,
                401: ResponseErrorsSchema("AUTH_ERROR"),
            },
        },
        handler: async (req, res) => {
            const { refreshToken } = req.body;

            try {
                const decoded = jwt.verify(
                    refreshToken,
                    env.JWT_REFRESH_SECRET
                );

                const tokenData = RefreshTokenSchema.parse(decoded);

                const user = await app.db.user.findUnique({
                    where: { id: tokenData.idUsuario }
                });

                if (!user || !user.active) {
                    return res.code(401).send({
                        messageKey: "AUTH_ERROR",
                        message: "Sesión no válida"
                    });
                }

                return res.code(200).send(AuthOK(user));

            } catch {
                return res.code(401).send({
                    messageKey: "AUTH_ERROR",
                    message: "Refresh token inválido o caducado"
                });
            }
        }
    });

    app.route({
        method: "POST",
        url: "/logout",
        schema: {
            ...routeSchema,
            description: "Cierra la sesión del usuario",
            body: LogoutReqSchema,
            response: {
                200: z.object({
                    messageKey: z.literal("LOGOUT_SUCCESS"),
                    message: z.string()
                }),
                401: ResponseErrorsSchema("AUTH_ERROR"),
            },
        },
        handler: async (req, res) => {
            const { refreshToken } = req.body;

            try {
                jwt.verify(
                    refreshToken,
                    env.JWT_REFRESH_SECRET
                );

                return res.code(200).send({
                    messageKey: "LOGOUT_SUCCESS",
                    message: "Sesión cerrada correctamente"
                });

            } catch {
                return res.code(401).send({
                    messageKey: "AUTH_ERROR",
                    message: "Refresh token inválido o caducado"
                });
            }
        }
    });

}

function AuthOK(user: UserType): LoginResSuccessInterface {
    const AccessTokenData: z.infer<typeof AccessTokenSchema> = {
        tokenType: "ACCESS",
        idUsuario: user.id,
        rol: user.rol
    };

    const RefreshTokenData: z.infer<typeof RefreshTokenSchema> = {
        tokenType: "REFRESH",
        idUsuario: user.id,
        rol: user.rol
    };

    return {
        access_token: jwt.sign(
            AccessTokenData,
            env.JWT_ACCESS_SECRET,
            { expiresIn: "6h" }
        ),
        refresh_token: jwt.sign(
            RefreshTokenData,
            env.JWT_REFRESH_SECRET,
            { expiresIn: "7d" }
        ),
        user: {
            id: user.id,
            email: user.email,
            username: user.username,
            rol: user.rol,
            purse: user.purse
        }
    };

}
