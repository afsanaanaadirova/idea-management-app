import { z } from "zod";

export const userGetSchema = z.object({
  success: z.boolean(),

  data: z.object({
    users: z.array(
      z.object({
        id: z.number(),
        fulLName: z.string(),
        roles: z.array(
          z.object({
            roleName: z.string(),
          })
        ),
        active: z.boolean(),
      })
    ),

    pageIndex: z.number(),
    totalPages: z.number(),
    totalCount: z.number(),
    hasPreviousPage: z.boolean(),
    hasNextPage: z.boolean(),
    pageSize: z.number(),
  }),

  message: z.string().nullable(),
  error: z.string().nullable(),
  errorCode: z.number().nullable(),
});
