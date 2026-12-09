import fastify from "fastify";
import { env } from './utils/env.js';
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { serializerCompiler, validatorCompiler } from "fastify-type-provider-zod";


import { swaggerMiddleware } from "./middleware/Swagger.js";
import { databaseMiddleware } from "./middleware/Database.js";
import { cookiesMiddleware } from "./middleware/Cookies.js";
import { cacheMiddleware } from "./middleware/Cache.js";
import { errorHandler } from "./middleware/ErrorHandler.js";
import { authMiddleware } from "./middleware/Auth.js";
import { corsMiddleware } from "./middleware/Cors.js";
import { loggerMiddleware } from "./middleware/Logger.js";

import { stdout } from "process";
import Router_Auth from "./routes/Auth.route.js";
import Router_Admin from "./routes/Admin/index.js";
import Router_Client from "./routes/Client/index.js";

stdout.write("Starting API...\n");

const app = fastify().withTypeProvider<ZodTypeProvider>();

await corsMiddleware(app);
await errorHandler(app);
if (env.ENVIRONMENT != "production") { await swaggerMiddleware(app); }
await databaseMiddleware(app);
await cookiesMiddleware(app);
await cacheMiddleware(app);
await authMiddleware(app);
await loggerMiddleware(app);
app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

app.register(Router_Auth, { prefix: "/Auth" });

app.register(async function (adminApp) {
	adminApp.addHook("preHandler", adminApp.jwtValid_Admin);
	adminApp.register(Router_Admin);
}, { prefix: "/Admin" });

app.register(async function (OperarioApp) {
	OperarioApp.addHook("preHandler", OperarioApp.jwtValid_Cliente);
	OperarioApp.register(Router_Client);
}, { prefix: "/Operario" });

await app.ready();
await app.db.$queryRawUnsafe("SELECT 1;"); // Test DB connection


const port = Number(process.env.PORT ?? 3001);
const host = process.env.HOST ?? "0.0.0.0";

try {
	await app.listen({ port, host });
	app.logger.info(`API running at http://localhost:${port}`);
	app.logger.info(`Swagger docs at http://localhost:${port}/docs`);
} catch (error) {
	app.logger.error(error);
	process.exit(1);
}