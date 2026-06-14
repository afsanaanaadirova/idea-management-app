import { z } from "zod";

export const IdeasSchema = z.object({
    success: z.boolean(),
    data: z.object({
        ideas: z.array(z.object({
            id: z.number(),
            organizationName: z.string(),
            topic: z.string(),
            applierFullName: z.string(),
            averageMark: z.string(),
            createdAt: z.string(),
            appealStatus: z.string(),
            appealStatusId: z.number()
        })),
        totalCount: z.number(),
        pageSize: z.number()
    }),
    message: z.string().nullable(),
    error: z.string().nullable(),
    errorCode: z.number().nullable(),
});
