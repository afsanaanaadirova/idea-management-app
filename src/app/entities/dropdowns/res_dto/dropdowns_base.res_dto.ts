import { z } from "zod";
import { dropdownsBaseSchema } from "../schemas/resDtoValidations/dropdowns_base.schema";

export type DropdownsResDTO = z.infer<typeof dropdownsBaseSchema>
