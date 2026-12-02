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

await app.ready();
await app.db.$queryRawUnsafe("SELECT 1;"); // Test DB connection

app.listen({ port: 3000, host: "0.0.0.0" }, () => {
	app.logger.info("API running at http://localhost:3000/docs")
});