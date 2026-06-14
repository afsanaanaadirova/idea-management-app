import { useQuery } from "@tanstack/react-query";
import {  DropdownsRepository } from "../repositories";
import { RevalidateTagsEnum } from "@/data/enum/revalidate_tags.enum";

export const useAppealFileTypes = () => {
    return useQuery({
        queryKey: [RevalidateTagsEnum.APPEALFILETYPES],
        queryFn: () => {
            return DropdownsRepository.appealFileTypes();
        },
    });
};
