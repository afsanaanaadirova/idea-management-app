import { useQuery } from "@tanstack/react-query";
import {  DropdownsRepository } from "../repositories";
import { RevalidateTagsEnum } from "@/data/enum/revalidate_tags.enum";

export const useAppealStatuses = () => {
    return useQuery({
        queryKey: [RevalidateTagsEnum.APPEALSTATUSES],
        queryFn: () => {
            return DropdownsRepository.appealStatuses();
        },
    });
};
