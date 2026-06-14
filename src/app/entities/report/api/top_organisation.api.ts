import { useQuery } from "@tanstack/react-query";
import { RevalidateTagsEnum } from "@/data/enum/revalidate_tags.enum";
import ReportRepository from "../repositories";

export const useTopOrganisation = (query: string) => {
    return useQuery({
        queryKey: [RevalidateTagsEnum.TOPORGANISATIONS, query],
        queryFn: () => {
            return ReportRepository.topOrganisation(query)
        },
         enabled: !!query,
    });
};
