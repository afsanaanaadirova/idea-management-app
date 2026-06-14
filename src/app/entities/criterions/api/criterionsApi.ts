import { useQuery } from "@tanstack/react-query";
import { CriterionsRepository } from "../repositories";
import { RevalidateTagsEnum } from "@/data/enum/revalidate_tags.enum";

export const useCriterions = () => {
    return useQuery({
        queryKey: [RevalidateTagsEnum.CRITERIONS],
        queryFn: () => {
            return CriterionsRepository.criterions();
        },
    });
};
