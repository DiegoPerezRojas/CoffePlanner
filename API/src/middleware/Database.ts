import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../prisma/generated/prisma/client.js";
import { env } from "../utils/env.js";

export async function databaseMiddleware(app: MyFastifyInstance): Promise<void> {
    const adapter = new PrismaPg(env.DATABASE_URL_POOLED);
    const prisma = new PrismaClient({ adapter });

    await prisma.$connect();
    await prisma.$queryRaw`SELECT 1`;

    console.log("Conexión con PostgreSQL Neon establecida");

    app.decorate("db", {
        getter() {
            return prisma;
        },
    });
}
declare module "fastify" {
    interface FastifyInstance { db: PrismaClient; }
}