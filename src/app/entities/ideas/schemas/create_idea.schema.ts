import * as z from "zod";

const requiredMsg = "Bu xana doldurulmalıdır.";
const regexMsg = "Yalnız hərf daxil edilə bilər.";
const regexCode = /^[A-Za-zƏəÖöÜüÇçŞşĞğIı\s]+$/;
const MAX_FILE_SIZE = 20 * 1024 * 1024;

export const createIdeaSchema = z.object({
  applier: z.object({
    name: z.string().trim().min(1, requiredMsg).regex(regexCode, regexMsg),

    surname: z.string().trim().min(1, requiredMsg).regex(regexCode, regexMsg),

    patronymic: z
      .string()
      .trim()
      .min(1, requiredMsg)
      .regex(regexCode, regexMsg),
    email: z.email({ message: requiredMsg }),
  }),
  organisationId: z.number({ message: requiredMsg }).min(1, requiredMsg),
  topic: z.string().min(1, requiredMsg),
  text: z
    .string()
    .min(1, requiredMsg)
    .max(750, "Mətn həcmi çoxdur, xahiş olunur azaldın."),
  criterions: z
    .array(
      z.object({
        id: z.number().optional(),
        check: z.boolean().optional(),
        value: z.string().optional(),
      }),
    )
    .refine(
      (arr) => arr.some((c) => c.check && c.value && c.value.trim().length > 0),
      { message: "Ən azı bir kriteriya seçilməli və dəyər yazılmalıdır" },
    ),
  appealFiles: z
    .array(z.any())
    .optional()
    .refine((arr) => !arr || arr.length <= 5, {
      message: "5-dən artıq sənəd yükləmək olmaz",
    })
    .refine(
      (arr) =>
        !arr ||
        arr.every((fileObj: any) => {
          const size = fileObj.file ? fileObj.file.size : fileObj.size;
          return size <= MAX_FILE_SIZE;
        }),
      { message: "Faylın həcmi 20 MB-dan artıq ola bilməz" },
    ),
});
