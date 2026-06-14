import * as z from "zod/mini";

export const quotasFilterSchema = z.object({
    code: z.nullable(z.number()),
    permitType: z.nullable(z.number()),
    permitKind: z.nullable(z.number()),
    exchangeType: z.nullable(z.number()),
    status: z.nullable(z.number()),
    minDate: z.string(),
    maxDate: z.string()
})