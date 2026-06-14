import { useQuery } from "@tanstack/react-query";
import { RevalidateTagsEnum } from "@/data/enum/revalidate_tags.enum";
import ReportRepository from "../repositories";

export const useReportGetAllApi = (query: string) => {
    return useQuery({
        queryKey: [RevalidateTagsEnum.REPORTGETALLAPI, query],
        queryFn: () => {
            return ReportRepository.reportGetAll(query)
        },
    });
};
