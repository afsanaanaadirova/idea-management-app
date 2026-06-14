import * as z from "zod";

const requiredMsg = "Bu xana doldurulmalıdır.";

export const createCommentSchema = z.object({
  parentId: z.number().nullable(),
  appealId:z.number().min(1, "Zəhmət olmasa qurum seçin"),
  comment:z.string().min(1, requiredMsg),
  mark:z.number().nullable(),
});