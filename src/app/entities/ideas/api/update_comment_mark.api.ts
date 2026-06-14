import { useMutation, useQueryClient } from "@tanstack/react-query";
import { RevalidateTagsEnum } from "@/data/enum/revalidate_tags.enum";
import { CommentMarkUpdateModel } from "../models/comment_mark_update.model";
import { IdeasRepository } from "../repositories";

export const useUpdateCommentMarkApi = (id: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CommentMarkUpdateModel) => {
      return IdeasRepository.updateCommentMark(id, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [RevalidateTagsEnum.IDEABYID],
      });
      
    },
  });
};
