import { useMutation, useQueryClient } from "@tanstack/react-query";
import { UserCreateModel } from "../models/user_create.model";
import { RevalidateTagsEnum } from "@/data/enum/revalidate_tags.enum";
import UserRepository from "../repositories";

export const userCreateApi = () => {
    const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: UserCreateModel) => {
      return UserRepository.userCreate(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [RevalidateTagsEnum.USERS],
      });
    },
  });
};
