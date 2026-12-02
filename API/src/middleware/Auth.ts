import type { FastifyRequest, FastifyReply } from "fastify";
import type { z } from "zod";
import fastifyAuth from "@fastify/auth";
import jwt from 'jsonwebtoken';
import { AccessTokenSchema } from "../schemas/Tokens.schema.js";
import { env } from "../utils/env.js";
import { handleJWTerror } from "./ErrorHandler.js";

export async function authMiddleware(app: MyFastifyInstance): Promise<void> {
	app.decorate("jwtValid_Cliente", async (req: FastifyRequest, _res: FastifyReply) => {
		try {
			const token = extractToken(req);

			if (!token) {
				return _res.code(401).send({
					messageKey: "UNAUTHORIZED",
					message: "Token no proporcionado"
				});
			}

			const verifiedToken = jwt.verify(token, env.JWT_ACCESS_SECRET);
			const parsedToken = AccessTokenSchema.parse(verifiedToken);

			const user = await app.db.user.findUnique({
				where: {
					id: parsedToken.idUsuario
				}
			});

			if (!user) {
				return _res.code(403).send({
					messageKey: "FORBIDDEN",
					message: "Usuario no encontrado",
				});
			}

			req.caller = parsedToken;
		} catch (err) {
			return handleJWTerror(err, _res)
		}
	});
	app.decorate("jwtValid_Admin", async (req: FastifyRequest, _res: FastifyReply) => {
		try {
			const token = extractToken(req);

			if (!token) {
				return _res.code(401).send({
					messageKey: "UNAUTHORIZED",
					message: "Token no proporcionado"
				});
			}

			const verifiedToken = jwt.verify(token, env.JWT_ACCESS_SECRET);
			const parsedToken = AccessTokenSchema.parse(verifiedToken);

			const user = await app.db.user.findUnique({
				where: {
					id: parsedToken.idUsuario
				}
			});

			if (!user) {
				return _res.code(403).send({
					messageKey: "FORBIDDEN",
					message: "Usuario no encontrado",
				});
			}

			if (user.rol !== "ADMIN") {
				return _res.code(403).send({
					messageKey: "FORBIDDEN",
					message: "Requiere rol ADMIN",
				});
			}

			req.caller = parsedToken;
		} catch (err) {
			return handleJWTerror(err, _res)
		}
	});

	function extractToken(req: FastifyRequest) {
		const auth = req.headers.authorization;
		if (!auth || !auth.startsWith("Bearer ")) {
			console.log("Token no encontrado")
			return null;
		}
		return auth.replace("Bearer ", "");
	}


	app.register(fastifyAuth);

	return Promise.resolve();
}

declare module "fastify" {
    interface FastifyInstance {
        jwtValid_Cliente: (
            req: FastifyRequest,
            reply: FastifyReply
        ) => Promise<void>;

        jwtValid_Admin: (
            req: FastifyRequest,
            reply: FastifyReply
        ) => Promise<void>;
    }
}