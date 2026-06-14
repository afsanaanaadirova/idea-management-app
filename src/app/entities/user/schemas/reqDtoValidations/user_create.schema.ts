import * as z from "zod";

const requiredMsg = "Bu xana doldurulmalıdır.";

const nameValidation = z
  .string()
  .min(1, requiredMsg)
  .trim()
  .regex(/^[A-Za-zƏəÖöÜüÇçŞşĞğİı]+$/, "Yalnız hərflərdən ibarət olmalıdır");

export const userSchema = z.object({
  pin: z
    .string()
    .length(7, "Pin kodu 7 simvoldan ibarət olmalıdır")
    .regex(/^[A-Za-z0-9]+$/, "Pin yalnız hərf və rəqəmlərdən ibarət olmalıdır"),

  name: nameValidation,
  surname: nameValidation,
  patronymic: nameValidation,

  organisationId: z
    .number({
      message: requiredMsg,
    })
    .min(1, requiredMsg),

  roleIds: z.array(z.number()).min(1, "Ən azı 1 rol seçilməlidir"),
});