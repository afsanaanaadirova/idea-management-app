import { useQuery } from "@tanstack/react-query";
import { RevalidateTagsEnum } from "@/data/enum/revalidate_tags.enum";
import { IdeasRepository } from "../repositories";

export const useGetApplierInfoByEmail = (query: string) => {
  return useQuery({
    queryKey: [RevalidateTagsEnum.USERFINDER, query],
    queryFn: () => IdeasRepository.getApplierInfoByEmail(query),
    enabled: !!query,
  });
};
