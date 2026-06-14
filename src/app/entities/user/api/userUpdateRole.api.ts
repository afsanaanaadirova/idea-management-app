import { useMutation, useQueryClient } from "@tanstack/react-query";
import { UserUpdateRoleFormModel } from "../models/user_update_role.model";
import UserRepository from "../repositories";

export const userUpdateRoleApi = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: UserUpdateRoleFormModel) => {
      return UserRepository.userUpdateRole(data);
    },
    onSuccess: () => {
      queryClient.clear();
    },
  });
};
