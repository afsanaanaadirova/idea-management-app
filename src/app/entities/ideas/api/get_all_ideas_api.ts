import { useQuery } from "@tanstack/react-query";
import { RevalidateTagsEnum } from "@/data/enum/revalidate_tags.enum";
import { IdeasRepository } from "../repositories";

export const useGetAllIdeas = (query: string) => {
    return useQuery({
        queryKey: [RevalidateTagsEnum.IDEAS, query],
        queryFn: () => {
            return IdeasRepository.GetAllIdeas(query);
        },
    });
};
