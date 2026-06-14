import { z } from "zod";

export const dropdownsBaseSchema = z.object({
  success: z.boolean(),

  data: z.array(
    z.object({
      id: z.number(),
      name: z.string(),
    })
  ),

  message: z.string().nullable(),
  error: z.string().nullable(),
  errorCode: z.number().nullable(),
});

