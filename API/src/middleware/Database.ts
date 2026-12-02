import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../prisma/generated/prisma/client";
import { env } from "../utils/env.js";

export async function databaseMiddleware(app: MyFastifyInstance): Promise<void> {
	const adapter = new PrismaPg(env.DATABASE_URL);
	const prisma = new PrismaClient({ adapter });
	app.decorate("db", {
		getter() {
			return prisma;
		},
	});

	return Promise.resolve();
}
declare module "fastify" {
	interface FastifyInstance { db: PrismaClient; }
}