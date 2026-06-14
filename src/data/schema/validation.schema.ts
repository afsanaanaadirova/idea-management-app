import { z } from "zod";

export const returnModalSchema = z.object({
  description: z
    .string()
    .refine((val) => val.trim().length > 0, {
      message: "Təsvir boş ola bilməz",
    })
    .min(5, { message: "Təsvir ən azı 5 simvol olmalıdır" })
    .max(500, { message: "Təsvir ən çox 500 simvol ola bilər" }),
});

export type ReturnModalForm = z.infer<typeof returnModalSchema>;
