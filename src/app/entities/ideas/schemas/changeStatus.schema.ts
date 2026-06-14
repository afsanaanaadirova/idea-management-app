import * as z from "zod";

export const ChangeStatusSchema = z.object({
    status: z.union([
        z.number(),
        z.null(),
    ]).check(z.refine((val) => val !== null, "Seçilməlidir")),
    text: z.string().min(1, 'Bu xana doldurulmalıdır.').max(300, "Mətn həcmi çoxdur, xahiş olunur azaldın."),
})





