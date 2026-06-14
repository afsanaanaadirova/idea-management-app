import { z } from "zod";

export const ApproverCriteriasSchema = z.object({
    success: z.boolean(),
    data: z.array(z.object({
        criterionId: z.number(),
        name: z.string(),
        description: z.string(),
        value: z.string().nullable(),
        isApplicant: z.boolean(),
        isLeader: z.boolean()
    })),
    message: z.string().nullable(),
    error: z.string().nullable(),
    errorCode: z.number().nullable(),
});