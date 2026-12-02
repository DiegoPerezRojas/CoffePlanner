
export async function cacheMiddleware(app: MyFastifyInstance): Promise<void> {
	app.addHook("onRequest", async (req, res) => {
		const routeOptions = req.routeOptions.config;

		if (req.method != "GET" && routeOptions.cache != null) {
			if (routeOptions.cache == "no-cache") {
				app.logger.warn(`Cache should only be used for GET requests. At ${req.method} ${req.url}`);
			} else {
				app.logger.fatal(`Cache should only be used for GET requests. At ${req.method} ${req.url}`);
			}
		}

		switch (routeOptions.cache) {
			case "no-cache":
				res.header("Cache-Control", "no-cache"); // No cache
				break;
			case "1h":
				res.header("Cache-Control", "private, max-age=3600"); // Cache for 1 hour
				break;
			default:
				res.header("Cache-Control", "private, max-age=60"); // Cache for 1 minute
				break;
		}
	});

	return Promise.resolve();
}
declare module "fastify" {
	interface FastifyContextConfig {
		cache?: "1h" | "no-cache";
	}
}