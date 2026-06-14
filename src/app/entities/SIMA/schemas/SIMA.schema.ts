import { z } from "zod";

export const SIMASchema = z.object({
  success: z.boolean(),
  data: z.object({
    qrUrl: z.string(),
    operationId: z.string(),
  }),
  message: z.string().nullable(),
  error: z.string().nullable(),
  errorCode: z.number().nullable(),
});
