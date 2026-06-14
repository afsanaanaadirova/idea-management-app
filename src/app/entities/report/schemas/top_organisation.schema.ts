import { z } from "zod";

export const topOrganisationSchema = z.object({
    success: z.boolean(),

    data: z.array(
        z.object({
            id: z.number(),
            name: z.string(),
            count: z.number()
        })
    ),

    message: z.string().nullable(),
    error: z.string().nullable(),
    errorCode: z.number().nullable(),
});

