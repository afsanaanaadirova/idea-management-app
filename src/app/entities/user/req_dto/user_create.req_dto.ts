import { z } from "zod";
import { userSchema } from "../schemas/reqDtoValidations/user_create.schema";

export type UserCreateReqDTO = z.infer<typeof userSchema>