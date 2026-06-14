import { z } from "zod";
import { userGetSchema } from "../schemas/resDtoValidations/user_get.schema";

export type UserGetResDTO = z.infer<typeof userGetSchema>
