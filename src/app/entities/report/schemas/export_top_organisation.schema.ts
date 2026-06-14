import { z } from "zod";

export const exportTopOrganisationSchema = z.object({
    success: z.boolean(),
    data:
        z.object({
            content: z.string(),
            contentType: z.string(),
            fileName: z.string()
        }),
    message: z.string().nullable(),
    error: z.string().nullable(),
    errorCode: z.number().nullable(),
});
