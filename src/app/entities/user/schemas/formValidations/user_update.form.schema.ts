import z from "zod";

export const userUpdateFormSchema = z.object({
  organisationId: z.number().min(1, "Bu xana doldurulmalıdır."),
  roleIds: z.array(z.number()).min(1, "Ən azı bir rol seçilməlidir"),
});
