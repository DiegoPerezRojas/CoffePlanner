import type { FastifyBaseLogger, FastifyInstance } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import type { Server, IncomingMessage, ServerResponse } from "http";
import { server } from "typescript";

declare global {
	type MyFastifyInstance = FastifyInstance<
		Server,
		IncomingMessage,
		ServerResponse,
		FastifyBaseLogger,
		ZodTypeProvider,
	>;
}