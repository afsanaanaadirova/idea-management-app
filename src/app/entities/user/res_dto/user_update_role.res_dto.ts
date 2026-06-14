import z from "zod";
import { userUpdateRoleSchema } from "../schemas/reqDtoValidations/user_update_role.schema";

export type UserUpdateRoleResDTO = z.infer<typeof userUpdateRoleSchema>
