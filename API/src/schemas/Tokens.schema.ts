import { z, ZodError } from "zod";
import { rol } from "../../prisma/generated/prisma/enums.js";

export const AccessTokenSchema = z.object({
	tokenType: z.enum(["ACCESS"]),
	idUsuario: z.number().int(),
	rol: z.enum(rol)
});
export const RefreshTokenSchema = z.object({
	tokenType: z.enum(["REFRESH"]),
	idUsuario: z.number().int(),
	rol: z.enum(rol)
});