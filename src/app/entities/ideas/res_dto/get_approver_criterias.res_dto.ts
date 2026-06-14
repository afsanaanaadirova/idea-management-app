import { z } from "zod";
import { ApproverCriteriasSchema } from "../schemas/get_approver_criterias.schema";

export type ApproverCriteriasResDTO = z.infer<typeof ApproverCriteriasSchema>