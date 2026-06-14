import z from "zod";

export const userUpdateRoleSchema = z.object({
    role: z.union([
        z.number(),
        z.null(),
    ]).check(z.refine((val) => val !== null, "Seçilməlidir")),
})
