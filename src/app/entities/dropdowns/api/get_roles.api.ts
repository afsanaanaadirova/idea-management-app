import { useQuery } from "@tanstack/react-query";
import {  DropdownsRepository } from "../repositories";
import { RevalidateTagsEnum } from "@/data/enum/revalidate_tags.enum";

export const useGetRoles = () => {
    return useQuery({
        queryKey: [RevalidateTagsEnum.GETROLES],
        queryFn: () => {
            return DropdownsRepository.roles();
        },
    });
};
