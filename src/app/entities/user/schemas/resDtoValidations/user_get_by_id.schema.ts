import { z } from "zod";

export const userGetByIdSchema = z.object({
  success: z.boolean(),

  data: z.object({
    pin: z.string(),
    fullName: z.string(),
    status: z.boolean(),
    organisationId: z.number(),
    roleIds: z.array(
      z.object({
        id: z.number(),
      })
    ),
  }),

  message: z.string().nullable(),
  error: z.string().nullable(),
  errorCode: z.number().nullable(),
});
