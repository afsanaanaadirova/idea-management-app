import { z } from "zod";
import { exportTopOrganisationSchema } from "../schemas/export_top_organisation.schema";

export type ExportTopOrganisationResDTO = z.infer<typeof exportTopOrganisationSchema>
