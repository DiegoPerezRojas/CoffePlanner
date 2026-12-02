
import type { FastifyError, FastifyReply, FastifyRequest } from "fastify";
import type { PrismaClientKnownRequestError } from "@prisma/client/runtime/client";
import {
    hasZodFastifySchemaValidationErrors,
    isResponseSerializationError,
} from "fastify-type-provider-zod";
import { z } from "zod";
import jwt from "jsonwebtoken";
import { env } from "../utils/env.js";

export async function errorHandler(app: MyFastifyInstance): Promise<void> {
    app.setErrorHandler(HandleError);
}

function HandleError(
    this: MyFastifyInstance,
    err: unknown,
    req: FastifyRequest,
    reply: FastifyReply
): FastifyReply {

    // Errores de validación de Fastify y Zod
    if (hasZodFastifySchemaValidationErrors(err)) {
        return reply.code(400).send(RequestMalformed(err, req));
    }

    // Errores de serialización de respuesta
    if (isResponseSerializationError(err)) {
        return reply.code(500).send(ResponseMalformed());
    }

    // Registro de errores
    if (err instanceof Error) {
        this.log.error(`Unhandled error: ${JSON.stringify(err.stack ?? "")}`);
    } else {
        this.log.error(`Unhandled non-error thrown: ${JSON.stringify(err)}`);
    }

    // Devolver errores completos durante desarrollo
    if (env.RETURN_FULL_ERRORS) {
        return reply.code(500).send(FullError(err, req));
    }

    // Errores de Prisma
    if (err instanceof Error) {

        if (err.name === "PrismaClientKnownRequestError") {
            const prismaError = err as PrismaClientKnownRequestError;

            switch (prismaError.code) {
                // Datos incorrectos
                case "P2000":
                case "P2011":
                case "P2012":
                case "P2016":
                    return reply.code(400).send({
                        errorType: "BAD_REQUEST",
                        messageKey: `PRISMA_ERROR.${prismaError.code}`,
                        message: "Los datos proporcionados no son válidos",
                    });

                // Conflictos con la base de datos
                case "P2002":
                case "P2003":
                case "P2004":
                case "P2014":
                    return reply.code(409).send({
                        errorType: "CONFLICT",
                        messageKey: `PRISMA_ERROR.${prismaError.code}`,
                        message: "Existe un conflicto con los datos proporcionados",
                    });

                // Registros no encontrados
                case "P2015":
                case "P2018":
                case "P2025":
                    return reply.code(404).send({
                        errorType: "NOT_FOUND",
                        messageKey: `PRISMA_ERROR.${prismaError.code}`,
                        message: "No se ha encontrado el registro solicitado",
                    });

                default:
                    return reply.code(500).send(
                        PrismaKnownRequestResponse(prismaError)
                    );
            }
        }

        if (err.name === "PrismaClientUnknownRequestError") {
            return reply.code(500).send(PrismaUnknownRequestResponse());
        }

        if (err.name === "PrismaClientRustPanicError") {
            return reply.code(500).send(PrismaRustPanicResponse());
        }

        if (err.name === "PrismaClientValidationError") {
            return reply.code(500).send(PrismaValidationResponse());
        }

        // Errores JWT no gestionados específicamente
        if (err instanceof jwt.JsonWebTokenError) {
            return reply.code(401).send({
                errorType: "UNAUTHORIZED",
                messageKey: "AUTH_ERROR",
                message: "El token no es válido",
            });
        }

        // Errores Zod generados manualmente
        if (err instanceof z.ZodError) {
            return reply.code(400).send({
                errorType: "BAD_REQUEST",
                messageKey: "ZOD_VALIDATION_ERROR",
                message: "Los datos proporcionados no cumplen el esquema",
            });
        }

        return reply.code(500).send(ThrownError(err));
    }

    return reply.code(500).send(UnknownError());
}

// --------------------------------------------------
// Errores de validación
// --------------------------------------------------

function RequestMalformed(
    err: FastifyError,
    req: FastifyRequest
): RequestMalformedType {
    return {
        errorType: "REQUEST_VALIDATION_ERROR",
        messageKey: "REQUEST_VALIDATION_ERROR",
        message: "Request does not match the schema",
        details: {
            issues: err.validation,
            method: req.method,
            url: req.url,
        },
    };
}

function ResponseMalformed(): InternalServerErrorType {
    return {
        errorType: "INTERNAL_SERVER_ERROR",
        messageKey: "RESPONSE_VALIDATION_ERROR",
        message: "Response does not match the schema",
    };
}

// --------------------------------------------------
// Errores generales
// --------------------------------------------------

function ThrownError(err: Error): InternalServerErrorType {
    return {
        errorType: "INTERNAL_SERVER_ERROR",
        messageKey: "INTERNAL_SERVER_ERROR",
        message: err.name,
    };
}

function UnknownError(): InternalServerErrorType {
    return {
        errorType: "INTERNAL_SERVER_ERROR",
        messageKey: "INTERNAL_SERVER_ERROR",
        message: "Unknown error",
    };
}

// --------------------------------------------------
// Errores de Prisma
// --------------------------------------------------

function PrismaKnownRequestResponse(
    err: PrismaClientKnownRequestError
): InternalServerErrorType {
    return {
        errorType: "INTERNAL_SERVER_ERROR",
        messageKey: `PRISMA_KNOWN_REQUEST_ERROR.${err.code}`,
        message: `See https://www.prisma.io/docs/orm/reference/error-reference#${err.code}`,
    };
}

function PrismaUnknownRequestResponse(): InternalServerErrorType {
    return {
        errorType: "INTERNAL_SERVER_ERROR",
        messageKey: "PRISMA_UNKNOWN_REQUEST_ERROR",
        message: "See https://www.prisma.io/docs/orm/reference/error-reference#prismaclientunknownrequesterror",
    };
}

function PrismaRustPanicResponse(): InternalServerErrorType {
    return {
        errorType: "INTERNAL_SERVER_ERROR",
        messageKey: "PRISMA_RUST_PANIC_ERROR",
        message: "See https://www.prisma.io/docs/orm/reference/error-reference#prismaclientrustpanicerror",
    };
}

function PrismaValidationResponse(): InternalServerErrorType {
    return {
        errorType: "INTERNAL_SERVER_ERROR",
        messageKey: "PRISMA_VALIDATION_ERROR",
        message: "See https://www.prisma.io/docs/orm/reference/error-reference#prismaclientvalidationerror",
    };
}

// --------------------------------------------------
// Errores completos (desarrollo)
// --------------------------------------------------

function FullError(
    err: unknown,
    req: FastifyRequest
): InternalServerErrorType {
    return {
        errorType: "INTERNAL_SERVER_ERROR",
        messageKey: "INTERNAL_SERVER_ERROR",
        message: "Got an unhandled error, details are attached",
        details: {
            request: req,
            error: err instanceof Error ? {
                name: err.name,
                message: err.message.split("\n").filter(line => line.trim() !== ""),
                stack: err.stack?.split("\n").filter(line => line.trim() !== ""),
                code: "code" in err ? err.code : undefined,
                cause: err.cause,
            } : err,
        },
    };
}

// --------------------------------------------------
// Errores JWT
// --------------------------------------------------

export function handleJWTerror(err: unknown, reply: FastifyReply) {
    console.error("Error:", err);

    if (err instanceof z.ZodError) {
        return reply.code(401).send({
            messageKey: "AUTH_ERROR",
            message: "El contenido del token no es válido",
        });
    }

    if (err instanceof jwt.TokenExpiredError) {
        return reply.code(401).send({
            messageKey: "TOKEN_EXPIRED",
            message: "El token ha expirado",
        });
    }

    if (err instanceof jwt.JsonWebTokenError) {
        return reply.code(401).send({
            messageKey: "AUTH_ERROR",
            message: "El token no es válido",
        });
    }

    return reply.code(500).send({
        messageKey: "INTERNAL_SERVER_ERROR",
        message: "Error interno del servidor",
    });
}

// --------------------------------------------------
// Esquemas Zod
// --------------------------------------------------

export const RequestMalformedSchema = z.object({
    errorType: z.literal("REQUEST_VALIDATION_ERROR"),
    messageKey: z.literal("REQUEST_VALIDATION_ERROR"),
    message: z.string(),
    details: z.object({
        method: z.string(),
        url: z.string(),
        issues: z.array(z.unknown()).optional(),
    }).optional(),
});

type RequestMalformedType = z.infer<typeof RequestMalformedSchema>;

export const BadRequestSchema = z.object({
    errorType: z.literal("BAD_REQUEST"),
    messageKey: z.string(),
    message: z.string(),
});

export const ConflictSchema = z.object({
    errorType: z.literal("CONFLICT"),
    messageKey: z.string(),
    message: z.string(),
});

export const NotFoundSchema = z.object({
    errorType: z.literal("NOT_FOUND"),
    messageKey: z.string(),
    message: z.string(),
});

export const UnauthorizedSchema = z.object({
    errorType: z.literal("UNAUTHORIZED"),
    messageKey: z.string(),
    message: z.string(),
});

export const InternalServerErrorSchema = z.object({
    errorType: z.literal("INTERNAL_SERVER_ERROR"),
    messageKey: z.string(),
    message: z.string(),
    details: env.RETURN_FULL_ERRORS ? z.any().optional() : z.undefined().optional(),
});

type InternalServerErrorType = z.infer<typeof InternalServerErrorSchema>;
