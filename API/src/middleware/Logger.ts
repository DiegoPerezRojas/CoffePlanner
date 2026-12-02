import type { DestinationStream, Logger, TransportPipelineOptions, TransportTargetOptions } from "pino";
import { pino, transport } from "pino";
import { env } from "../utils/env.js";



export async function loggerMiddleware(app: MyFastifyInstance): Promise<void> {
	app.addHook("onResponse", (req, reply, done) => {
		const callerId = req.caller?.idUsuario ?? "unknown";
		reply.header("User-ID", callerId);

		const reqId = req.headers["Request-ID"] ?? "No ID";
		reply.header("Request-ID", reqId);

		done();
	});

	app.decorate("logger", {
		getter() {
			return getLogger("FastifyApp");
		},
	});

	await Promise.resolve();
}

declare module "fastify" {
	interface FastifyInstance { logger: Logger; }
}

function getLogger(serviceName: string): Logger {
	const targetDev = {
		level: "info",
		target: "pino-pretty",
		options: {
			colorize: true,
			levelFirst: true,
			ignore: "pid,hostname,service",
			messageFormat: `[${serviceName}] {msg}`,
		},
	};
	const targetProd = {	//STDOUT, no formatting
		target: "pino/file",
		options: { destination: 1 }
	};


	const targets = new Array<TransportPipelineOptions | TransportTargetOptions>(
		env.ENVIRONMENT == "development" ? targetDev : targetProd
	);

	// eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion -- No typescript support it seems
	const transports = transport({ targets }) as DestinationStream;

	const options = {
		base: { service: serviceName },
		timestamp: pino.stdTimeFunctions.isoTime,
	};

	return pino(options, transports);
}
