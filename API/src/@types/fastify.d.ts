import type {
    FastifyBaseLogger,
    FastifyInstance,
    FastifyRequest,
    FastifyReply
} from "fastify";

import type { ZodTypeProvider } from "fastify-type-provider-zod";
import type { Server, IncomingMessage, ServerResponse } from "http";
import type { PrismaClient } from "../../prisma/generated/prisma/client.js";
import type { z } from "zod";
import type { AccessTokenSchema } from "../schemas/Tokens.schema.js";

declare module "fastify" {
    interface FastifyInstance {
        db: PrismaClient;
        jwtValid_Cliente: (req: FastifyRequest, reply: FastifyReply) => Promise<void>;
        jwtValid_Admin: (req: FastifyRequest, reply: FastifyReply) => Promise<void>;
    }

    // Aquí declaras la propiedad caller
    interface FastifyRequest {
        caller: z.infer<typeof AccessTokenSchema>;
    }
}

declare global {
    type MyFastifyInstance = FastifyInstance<
        Server,
        IncomingMessage,
        ServerResponse,
        FastifyBaseLogger,
        ZodTypeProvider
    >;
}

export {};