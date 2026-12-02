import cors from "@fastify/cors";
import { env } from "../utils/env.js";

export async function corsMiddleware(app: MyFastifyInstance): Promise<void> {
	await app.register(cors, {
		origin: /*env.ALLOWED_ORIGINS*/ true,
		methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
		credentials: true
	});
}