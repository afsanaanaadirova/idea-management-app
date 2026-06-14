import * as z from "zod/mini";

export const returnSchema = z.object({
    description: z.string().check(z.minLength(1, "Doldurulmalıdır")),
})

export const returnModalSchema = z.partial(returnSchema);
