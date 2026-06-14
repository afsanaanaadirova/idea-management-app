import * as z from "zod/mini";

export const RoleSchema = z.object({
    role: z.union([
        z.number(),
        z.null(),
    ]).check(z.refine((val) => val !== null, "Seçilməlidir")),
})




