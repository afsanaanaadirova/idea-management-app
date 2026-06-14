import { useQuery } from "@tanstack/react-query";
import {  DropdownsRepository } from "../repositories";
import { RevalidateTagsEnum } from "@/data/enum/revalidate_tags.enum";

export const useOrganisations = () => {
    return useQuery({
        queryKey: [RevalidateTagsEnum.ORGANISATIONS],
        queryFn: () => {
            return DropdownsRepository.organisations();
        },
    });
};
