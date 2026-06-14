import { useMutation, useQueryClient } from "@tanstack/react-query";
import { RevalidateTagsEnum } from "@/data/enum/revalidate_tags.enum";
import { CreateCommentModel } from "../models/create_comment.model";
import { IdeasRepository } from "../repositories";

export const createCommentApi = () => {
    const queryClient = useQueryClient();
    return useMutation({
    mutationFn: (data: CreateCommentModel) => {
      return IdeasRepository.createComment(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [RevalidateTagsEnum.IDEABYID],
      });
    },
  });
};
