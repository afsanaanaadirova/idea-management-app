import { useMutation, useQueryClient } from "@tanstack/react-query";
import { RevalidateTagsEnum } from "@/data/enum/revalidate_tags.enum";
import { CreateIdeaModel } from "../models/create_idea.model";
import { IdeasRepository } from "../repositories";

export const createIdeaApi = () => {
    const queryClient = useQueryClient();
    return useMutation({
    mutationFn: (data: CreateIdeaModel) => {
      return IdeasRepository.createIdea(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [RevalidateTagsEnum.USERS],
      });
    },
  });
};
