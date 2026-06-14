import { z } from "zod";
import { userGetByIdSchema } from "../schemas/resDtoValidations/user_get_by_id.schema";

export type UserGetByIdResDTO = z.infer<typeof userGetByIdSchema>