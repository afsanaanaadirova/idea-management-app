import * as z from "zod";

export const EvaulateCriteriaSchema = z.object({
    appealCriteria: z.array(z.object({
        id: z.number(),
    }))
});
