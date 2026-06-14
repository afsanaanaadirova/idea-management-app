import { useQuery } from "@tanstack/react-query";
import { RevalidateTagsEnum } from "@/data/enum/revalidate_tags.enum";
import ReportRepository from "../repositories";

export const useRatingGetIdea = (query?: string) => {
    return useQuery({
        queryKey: [RevalidateTagsEnum.REPORTGETALLAPI, query],
        queryFn: () => {
            return ReportRepository.ratingGetIdea(query as string)
        },
        enabled:Boolean(query),
        refetchOnWindowFocus: false,
    });
};
