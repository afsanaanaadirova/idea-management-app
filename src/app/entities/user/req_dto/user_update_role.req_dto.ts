import z from "zod";
import { userUpdateRoleSchema } from "../schemas/formValidations/user_update_role.schema";

export type UserUpdateRoleReqDTO = z.infer<typeof userUpdateRoleSchema>
