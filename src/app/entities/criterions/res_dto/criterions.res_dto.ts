import { z } from "zod";
import { CriterionSchema } from "../schemas/criterions.schema";

export type CriterionsResDTO = z.infer<typeof CriterionSchema>