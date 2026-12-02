import { z } from "zod"
import { rol } from "../../prisma/generated/prisma/enums";

const UserSchema = z.object({
    id: z.number().int(),
    email: z.email(),
    username: z.string(),
    password: z.string(),
    rol: z.enum(rol),
    active: z.boolean(),
    purse: z.number().int(),
});
const LoginReqBasicSchema = z.object({
    email: z.email(),
    password: z.string(),
});

const LoginReqRefreshTokenSchema = z.object({
    email: z.email(),
    refreshToken: z.string(),
});
const RegisterReqSchema = z.object({
    email: z.email(),
    username: z.string().min(3).max(30),
    password: z.string().min(8).max(72)
});

const LoginResSuccessSchema = z.object({
    access_token: z.string(),
    refresh_token: z.string(),
    user: UserSchema.omit({ password: true, active: true })
})
const LogoutReqSchema = z.object({
    refreshToken: z.string()
});

type LoginReqBasicInterface = z.infer<typeof LoginReqBasicSchema>;
type LoginReqRefreshTokenInterface = z.infer<typeof LoginReqRefreshTokenSchema>;
type LoginResSuccessInterface = z.infer<typeof LoginResSuccessSchema>;
type UserType = z.infer<typeof UserSchema>;
type RegisterType = z.infer<typeof RegisterReqSchema>

export {
    LoginReqBasicSchema,
    LoginReqRefreshTokenSchema,
    LoginResSuccessSchema,
    UserSchema,
    RegisterReqSchema,
    LogoutReqSchema
};
export type {
    LoginReqBasicInterface,
    LoginReqRefreshTokenInterface,
    LoginResSuccessInterface,
    UserType,
    RegisterType
};