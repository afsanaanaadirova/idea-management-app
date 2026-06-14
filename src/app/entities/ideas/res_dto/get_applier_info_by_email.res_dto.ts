import { z } from "zod";
import { GetApplierInfoByEmailSchema } from "../schemas/get_applier_info_by_email.schema";

export type GetApplierInfoByEmailResDTO = z.infer<typeof GetApplierInfoByEmailSchema>