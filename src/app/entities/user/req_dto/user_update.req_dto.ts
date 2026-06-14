import { z } from "zod";
import { userUpdateSchema } from "../schemas/reqDtoValidations/user_update.schema";

export type UserUpdateReqDTO = z.infer<typeof userUpdateSchema>