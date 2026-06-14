import * as z from "zod";

const requiredMsg = "Bu xana doldurulmalıdır.";

export const LoginSchema = z.object({
  name: z.string().min(1, requiredMsg),
  surname: z.string().min(1, requiredMsg),
  fatherName: z.string().min(1, requiredMsg),
  email: z.string().email(requiredMsg).min(1, requiredMsg),

  department: z
    .union([z.number(), z.string()])
    .refine(
      (val) => val !== null && val !== undefined && val !== "",
      requiredMsg
    ),

  ideaTopic: z
    .union([z.number(), z.string()])
    .refine(
      (val) => val !== null && val !== undefined && val !== "",
      requiredMsg
    ),

  ideaText: z
    .string()
    .min(1, requiredMsg)
    .max(750, "Mətn ən çox 750 simvol ola bilər."),

  files: z.any().refine((val) => val && val.length > 0, requiredMsg),

  acceptedCriteria: z.array(
    z
      .object({
        id: z.number(),
        check: z.boolean(),
        value: z.string().optional(),
      })
      .refine(
        (data) => {
          if (!data.check) return true;
          return data.value && data.value.length > 0;
        },
        {
          message: requiredMsg,
          path: ["value"],
        }
      )
  ),
});
