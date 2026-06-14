import { useMutation, useQueryClient } from "@tanstack/react-query";
import { RevalidateTagsEnum } from "@/data/enum/revalidate_tags.enum";
import { IdeasRepository } from "../repositories";
import { IdeaVerifyModel } from "../models/idea_verify.model";

export const useIdeaVerifyApi = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: IdeaVerifyModel) => {
      return IdeasRepository.ideaVerify(data)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [RevalidateTagsEnum.IDEAS],
      });
    },
  });
};
