import { z } from "zod";

export const GetApplierInfoByEmailSchema = z.object({
  success: z.boolean(),
  data: z.object({
    name: z.string(),
    surname: z.string(),
    patronymic: z.string(),
  }),
  message: z.string().nullable(),
  error: z.string().nullable(),
  errorCode: z.number().nullable(),
});
