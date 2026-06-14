import { z } from "zod";

export const userUpdateRoleSchema = z.object({
  success: z.boolean(),
  data: z.object({
    accessToken: z.string(),
    expiration: z.string().datetime(),
  }),
  message: z.string().nullable(),
  error: z.string().nullable(),
  errorCode: z.string().nullable(),
});
