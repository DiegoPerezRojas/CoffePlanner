import { z } from "zod";

export function ResponseErrorsSchema<T extends [string, ...string[]]>(
	...errorCodes: T
) {
	if (errorCodes.length === 0) {
		throw new Error("No error codes provided");
	}

	return z.object({
		messageKey: z.enum(errorCodes),
		message: z.string(),
	});
}