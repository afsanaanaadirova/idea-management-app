import { useMutation, useQueryClient } from "@tanstack/react-query";
import { RevalidateTagsEnum } from "@/data/enum/revalidate_tags.enum";
import { UserUpdateModel } from "../models/user_update.model";
import UserRepository from "../repositories";

export const userUpdateApi = (id: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: UserUpdateModel) => {
      return UserRepository.userUpdate(id,data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [RevalidateTagsEnum.USERS],
      });
    },
  });
};
