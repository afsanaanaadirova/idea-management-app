import * as z from "zod";

export const ideaVerifySchema = z.object({
  appealId: z.number(),
  code: z.string(),
});
