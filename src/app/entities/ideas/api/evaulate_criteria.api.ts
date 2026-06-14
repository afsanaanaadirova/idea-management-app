import { useMutation, useQueryClient } from "@tanstack/react-query";
import { RevalidateTagsEnum } from "@/data/enum/revalidate_tags.enum";
import { IdeasRepository } from "../repositories";
import { EvaulateCriteriaModel } from "../models/evaulate_criteria.model";

export const useEvaulateCriteriaApi = (id: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: EvaulateCriteriaModel) => {
      return IdeasRepository.evaulateCriteria(id, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [RevalidateTagsEnum.IDEABYID],
      });
      
    },
  });
};
