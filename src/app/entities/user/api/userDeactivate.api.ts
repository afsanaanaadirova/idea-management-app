import { useMutation, useQueryClient } from "@tanstack/react-query";
import { RevalidateTagsEnum } from "@/data/enum/revalidate_tags.enum";
import UserRepository from "../repositories";

export const userDeactivateApi = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: boolean }) => 
      UserRepository.userDeactivate(id, data), 
    
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [RevalidateTagsEnum.USERS] });
    },
  });
};