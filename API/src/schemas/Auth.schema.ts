import { z } from "zod"
import { rol } from "../../prisma/generated/prisma/enums.js";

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
const UpdateProfileReqSchema = z.object({
    email: z.email().optional(),
    username: z.string().min(3).max(30).optional()
}).refine(
    (data) => data.email !== undefined || data.username !== undefined,
    { message: "Debes proporcionar al menos un campo para modificar" }
);
const UpdateUserReqSchema = z.object({
    username: z.string().min(3).max(30)
});

const UpdatePasswordReqSchema = z.object({
    currentPassword: z.string(),
    newPassword: z.string().min(8).max(72)
});


const ChangePasswordReqSchema = z.object({
    currentPassword: z.string(),
    newPassword: z.string().min(8).max(72)
});

const ForgotPasswordReqSchema = z.object({
    email: z.email()
});

const ForgotPasswordResSchema = z.object({
    messageKey: z.literal("PASSWORD_RECOVERY_REQUESTED"),
    message: z.string()
});
const ResetPasswordReqSchema = z.object({
    token: z.string().min(1),
    newPassword: z.string().min(8).max(72)
});

const ResetPasswordResSchema = z.object({
    messageKey: z.literal("PASSWORD_RESET_SUCCESS"),
    message: z.string()
});
const UserParamsSchema = z.object({
    id: z.coerce.number().int().positive()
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
    LogoutReqSchema,
    UpdateProfileReqSchema,
    ChangePasswordReqSchema,
    ForgotPasswordReqSchema,
    ForgotPasswordResSchema,
    ResetPasswordReqSchema,
    ResetPasswordResSchema,
    UpdateUserReqSchema,
    UpdatePasswordReqSchema,
    UserParamsSchema
};
export type {
    LoginReqBasicInterface,
    LoginReqRefreshTokenInterface,
    LoginResSuccessInterface,
    UserType,
    RegisterType
};