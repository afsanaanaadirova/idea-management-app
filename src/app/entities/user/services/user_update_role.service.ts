import axiosInstance from "@/app/lib/axios.config"
import { endpoints } from "@/data/utils/endpoints"
import { UserUpdateRoleFormModel } from "../models/user_update_role.model";

export const userUpdateRoleService = async (payload: UserUpdateRoleFormModel) => {
  const res = await axiosInstance.post(endpoints.user.userUpdateRoles(), payload);
  return res.data; 
};