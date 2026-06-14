import { z } from "zod";
import { topOrganisationSchema } from "../schemas/top_organisation.schema";

export type TopOrganisationResDTO = z.infer<typeof topOrganisationSchema>
