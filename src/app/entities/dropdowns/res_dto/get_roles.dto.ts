import { z } from "zod";
import { dropdownsBaseSchema } from "../schemas/resDtoValidations/dropdowns_base.schema";

export type GetRolesResDTO = z.infer<typeof dropdownsBaseSchema>
