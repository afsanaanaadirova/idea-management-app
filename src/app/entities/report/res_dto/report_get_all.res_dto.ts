import { z } from "zod";
import { reportGetAllSchema } from "../schemas/report_get_all.schema";

export type ReportGetAllResDTO = z.infer<typeof reportGetAllSchema>
