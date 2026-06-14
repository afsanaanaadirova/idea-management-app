import { z } from "zod";
import { EvaulateCriteriaSchema } from "../schemas/evaulate_criteria.schema";

export type EvaulateCriteriaReqDTO = z.infer<typeof EvaulateCriteriaSchema>