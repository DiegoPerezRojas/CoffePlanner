import { fastifyCookie } from "@fastify/cookie";
import { env } from "../utils/env.js";


export async function cookiesMiddleware(app: MyFastifyInstance): Promise<void> {
	app.register(fastifyCookie, {
		secret: env.COOKIES_SECRET, // for cookies signature
		hook: "onRequest", // set to false to disable cookie autoparsing or set autoparsing on any of the following hooks: 'onRequest', 'preParsing', 'preHandler', 'preValidation'. default: 'onRequest'
		parseOptions: {}  // options for parsing cookies
	});

	return Promise.resolve();
}