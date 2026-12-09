import dotenv from "dotenv";

dotenv.config({ path: "./service/.env" });
import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

export const env = createEnv({
    server: {
        DATABASE_URL: z.url(),
        PLAINTEXT_PW_ENABLED: z.stringbool(),
        JWT_ACCESS_SECRET: z.string().min(8),
        JWT_REFRESH_SECRET: z.string().min(8),
        COOKIES_SECRET: z.string().min(8),
        RETURN_FULL_ERRORS: z.stringbool().default(false),
        ENVIRONMENT: z.enum(["development", "production", "test"]),
        ALLOWED_ORIGINS: z.string(),
        DATABASE_URL_POOLED: z.url(),
    },
    runtimeEnv: process.env,
});