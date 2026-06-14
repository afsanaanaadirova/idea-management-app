import { z } from "zod";

export const reportGetAllSchema = z.object({
  success: z.boolean(),

  data: z.object({
    ratings: z.array(
      z.object({
        rowNumber: z.number(),
        mainId: z.number(),
        applierFullName: z.string(),
        organisationId:z.number(),
        organisationName: z.string(),
        ideaCount: z.number(),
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
