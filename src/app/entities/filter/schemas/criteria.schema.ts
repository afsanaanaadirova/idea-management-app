import * as z from "zod/mini";

export const IdeasTableCriteriaSchema = z.object({
    CriterionIds: z.optional(z.array(z.number())),
});


