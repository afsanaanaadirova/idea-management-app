import { useQuery } from "@tanstack/react-query";
import { DropdownsRepository } from "../repositories";
import { RevalidateTagsEnum } from "@/data/enum/revalidate_tags.enum";

export const useAppealClaims = (query: string) => {
  return useQuery({
    queryKey: [RevalidateTagsEnum.APPEALCLAIMS, query],
    queryFn: () => DropdownsRepository.appealClaims(query),
    enabled: !!query && !query.includes("undefined"), 
  });
};
