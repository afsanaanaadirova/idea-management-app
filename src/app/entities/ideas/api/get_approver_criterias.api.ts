import { useQuery } from "@tanstack/react-query";
import { RevalidateTagsEnum } from "@/data/enum/revalidate_tags.enum";
import { IdeasRepository } from "../repositories";

export const useGetApproverCriterias = (query: string) => {
    return useQuery({
        queryKey: [RevalidateTagsEnum.APPROVERCRITERIAS, query],
        queryFn: () => {
            return IdeasRepository.GetApproverCriterias(query);
        },
    });
};
