import fastifySwagger from "@fastify/swagger";
import fastifySwaggerUi from "@fastify/swagger-ui";
import { jsonSchemaTransform, createJsonSchemaTransformObject, jsonSchemaTransformObject } from "fastify-type-provider-zod";
import z from "zod";
const jsonSchema = z.toJSONSchema(z.globalRegistry);
const port = Number(process.env.PORT ?? 3001);


export async function swaggerMiddleware(app: MyFastifyInstance): Promise<void> {
	await app.register(fastifySwagger, {
		openapi: {
			openapi: "3.0.0",
			info: {
				title: "Test swagger",
				description: "Testing the Fastify swagger API",
				version: "0.1.1"
			},
			servers: [
				{
					url: `http://localhost:${port}`,
					description: "Development server"
				},
			],
			tags: [
				{ name: "Auth", description: "Auth related end-points" },
			],
			components: {
				securitySchemes: {
					cookie: { type: "http", scheme: "cookie", description: "JWT auth token, can be prefixed with \"Bearer \" or not." },
					JWT: { type: "http", scheme: "bearer", bearerFormat: "JWT", description: "JWT auth token, can be prefixed with \"Bearer \" or not." },
				},
			},
		},
		transform: jsonSchemaTransform,
		transformObject: jsonSchemaTransformObject
	});
	await app.register(fastifySwaggerUi, { routePrefix: "/docs", });
}