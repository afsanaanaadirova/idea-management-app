import * as z from "zod";

export const userUpdateSchema = z.object({
  organisationId: z.number(),
  roleIds: z.array(
    z.object({
      id: z.number(),
    })
  ),
});
