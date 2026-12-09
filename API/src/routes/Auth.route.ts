
import { z } from "zod";
import { env } from "../utils/env.js";
import bcrypt from "bcrypt";
import { randomBytes, createHash } from "node:crypto";
import jwt from "jsonwebtoken";
import type { FastifySchema } from "fastify";

import {
    LoginResSuccessSchema,
    LoginReqBasicSchema,
    type LoginResSuccessInterface,
    type UserType,
    RegisterReqSchema,
    LoginReqRefreshTokenSchema,
    LogoutReqSchema,
    UpdateProfileReqSchema,
    ChangePasswordReqSchema,
    ForgotPasswordReqSchema,
    ForgotPasswordResSchema,
    ResetPasswordReqSchema,
    ResetPasswordResSchema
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

    app.route({
        method: "PATCH",
        url: "/me",
        preHandler: app.jwtValid_Cliente,
        schema: {
            ...routeSchema,
            description: "Modifica los datos del usuario autenticado",
            body: UpdateProfileReqSchema,
            response: {
                200: LoginResSuccessSchema.shape.user,
                409: ResponseErrorsSchema("USER_ALREADY_EXISTS"),
            },
        },
        handler: async (req, res) => {
            const { email, username } = req.body;
            const idUsuario = req.caller.idUsuario;

            if (email) {
                const existingUser = await app.db.user.findUnique({
                    where: { email }
                });

                if (existingUser && existingUser.id !== idUsuario) {
                    return res.code(409).send({
                        messageKey: "USER_ALREADY_EXISTS",
                        message: "Ya existe un usuario con ese email"
                    });
                }
            }

            const user = await app.db.user.update({
                where: { id: idUsuario },
                data: {
                    ...(email !== undefined && { email }),
                    ...(username !== undefined && { username })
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

    app.route({
        method: "PATCH",
        url: "/me/password",
        preHandler: app.jwtValid_Cliente,
        schema: {
            ...routeSchema,
            description: "Cambia la contraseña del usuario autenticado",
            body: ChangePasswordReqSchema,
            response: {
                200: z.object({
                    messageKey: z.literal("PASSWORD_CHANGED"),
                    message: z.string()
                }),
                401: ResponseErrorsSchema("AUTH_ERROR"),
            },
        },
        handler: async (req, res) => {
            const { currentPassword, newPassword } = req.body;
            const idUsuario = req.caller.idUsuario;

            const user = await app.db.user.findUnique({
                where: { id: idUsuario }
            });

            if (!user || !user.active) {
                return res.code(401).send({
                    messageKey: "AUTH_ERROR",
                    message: "Usuario no válido"
                });
            }

            const matches = await bcrypt.compare(
                currentPassword,
                user.password
            );

            if (!matches) {
                return res.code(401).send({
                    messageKey: "AUTH_ERROR",
                    message: "La contraseña actual es incorrecta"
                });
            }

            const hashedPassword = await bcrypt.hash(newPassword, 12);

            await app.db.user.update({
                where: { id: idUsuario },
                data: {
                    password: hashedPassword
                }
            });

            return res.code(200).send({
                messageKey: "PASSWORD_CHANGED",
                message: "Contraseña modificada correctamente"
            });
        }
    });

    app.route({
        method: "POST",
        url: "/forgot-password",
        schema: {
            ...routeSchema,
            description: "Solicita recuperar la contraseña",
            body: ForgotPasswordReqSchema,
            response: {
                200: ForgotPasswordResSchema
            },
        },
        handler: async (req, res) => {
            const { email } = req.body;

            const user = await app.db.user.findUnique({
                where: { email }
            });

            if (user && user.active) {
                // Generamos un token aleatorio de 32 bytes.
                const resetToken = randomBytes(32).toString("hex");

                // Guardamos únicamente su hash en la base de datos.
                const tokenHash = createHash("sha256")
                    .update(resetToken)
                    .digest("hex");

                // Invalidamos solicitudes anteriores de este usuario.
                await app.db.passwordResetToken.deleteMany({
                    where: { userId: user.id }
                });

                // Guardamos el nuevo token con una caducidad de 30 minutos.
                await app.db.passwordResetToken.create({
                    data: {
                        tokenHash,
                        userId: user.id,
                        expiresAt: new Date(Date.now() + 30 * 60 * 1000)
                    }
                });

                // SOLO para pruebas locales. No registrar tokens en producción.
                if (process.env.NODE_ENV === "development") {
                    app.log.info(
                        { resetToken },
                        "Token temporal de recuperación de contraseña"
                    );
                }

                return res.code(200).send({
                    messageKey: "PASSWORD_RECOVERY_REQUESTED",
                    message: "Si existe una cuenta asociada a ese correo, recibirás instrucciones para recuperar la contraseña"
                });
            }
        }
    });

    app.route({
        method: "POST",
        url: "/reset-password",
        schema: {
            ...routeSchema,
            description: "Restablece la contraseña mediante un token de recuperación",
            body: ResetPasswordReqSchema,
            response: {
                200: ResetPasswordResSchema,
                400: ResponseErrorsSchema("INVALID_RESET_TOKEN"),
            },
        },
        handler: async (req, res) => {
            const { token, newPassword } = req.body;

            // Calculamos el hash del token recibido.
            const tokenHash = createHash("sha256")
                .update(token)
                .digest("hex");

            // Buscamos el token en la base de datos.
            const resetToken = await app.db.passwordResetToken.findUnique({
                where: { tokenHash },
                include: { user: true }
            });

            // Comprobamos que exista, no se haya utilizado y no haya caducado.
            if (
                !resetToken ||
                resetToken.usedAt !== null ||
                resetToken.expiresAt <= new Date() ||
                !resetToken.user.active
            ) {
                return res.code(400).send({
                    messageKey: "INVALID_RESET_TOKEN",
                    message: "El token de recuperación no es válido o ha caducado"
                });
            }

            // Generamos el hash de la nueva contraseña.
            const hashedPassword = await bcrypt.hash(newPassword, 12);

            // Actualizamos la contraseña y marcamos el token como utilizado.
            await app.db.$transaction([
                app.db.user.update({
                    where: { id: resetToken.userId },
                    data: { password: hashedPassword }
                }),

                app.db.passwordResetToken.update({
                    where: { id: resetToken.id },
                    data: { usedAt: new Date() }
                }),

                // Invalidamos cualquier otra solicitud de recuperación.
                app.db.passwordResetToken.deleteMany({
                    where: {
                        userId: resetToken.userId,
                        id: { not: resetToken.id }
                    }
                })
            ]);

            return res.code(200).send({
                messageKey: "PASSWORD_RESET_SUCCESS",
                message: "Contraseña restablecida correctamente"
            });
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
