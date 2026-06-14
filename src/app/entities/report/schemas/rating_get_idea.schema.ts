import { z } from "zod";

export const ratingGetIdeaSchema = z.object({
  success: z.boolean(),

  data: z.array(
      z.object({
        id: z.number(),
        organisationName: z.string(),
        topic: z.string(),
        createdAt:  z.string(),
      })
  ),

  message: z.string().nullable(),
  error: z.string().nullable(),
  errorCode: z.number().nullable(),
});
