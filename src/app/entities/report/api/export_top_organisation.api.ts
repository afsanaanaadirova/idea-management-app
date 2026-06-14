import { useQuery } from "@tanstack/react-query";
import { RevalidateTagsEnum } from "@/data/enum/revalidate_tags.enum";
import ReportRepository from "../repositories";

export const useExportTopOrganisationService = (query: string, options = {}) => {
    return useQuery({
        queryKey: [RevalidateTagsEnum.EXPORTTOPORGANISATION, query],
        queryFn: () => ReportRepository.exportTopOrganisation(query),
        enabled: false, 
        ...options 
    });
};