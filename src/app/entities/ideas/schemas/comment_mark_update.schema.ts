import * as z from "zod";

export const commentMarkUpdateSchema = z.object({
    mark: z.number().nullable(),
});
