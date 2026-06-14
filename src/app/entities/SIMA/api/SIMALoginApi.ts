import { useQuery } from "@tanstack/react-query";
import { SIMARepository } from "../repositories";
import { RevalidateTagsEnum } from "@/data/enum/revalidate_tags.enum";

export const useSIMALogin = () => {
  return useQuery({
    queryKey: [RevalidateTagsEnum.SIMALOGIN],
    queryFn: () => {
      return SIMARepository.getSIMA();
    },
  });
};
