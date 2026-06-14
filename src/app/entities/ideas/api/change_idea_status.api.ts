import { useMutation, useQueryClient } from "@tanstack/react-query";
import { changeIdeaStatusModel } from "../models/change_idea_status.model";
import { RevalidateTagsEnum } from "@/data/enum/revalidate_tags.enum";
import { IdeasRepository } from "../repositories";

export const useChangeIdeaStatus = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }: { id: number, data: changeIdeaStatusModel }) => {
            return IdeasRepository.changeIdeaStatus(id, data)
        },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: [RevalidateTagsEnum.IDEABYID],
            });
        },
    });
};

