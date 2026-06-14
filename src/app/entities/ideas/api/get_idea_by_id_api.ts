import { useQuery } from "@tanstack/react-query";
import { RevalidateTagsEnum } from "@/data/enum/revalidate_tags.enum";
import { IdeasRepository } from "../repositories";

export const useGetIdeaById = (id?: number) => {
    return useQuery({
        queryKey: [RevalidateTagsEnum.IDEABYID, id],
        queryFn: () => IdeasRepository.GetIdeaById(id as number),
        enabled: typeof id === "number",
        // refetchOnWindowFocus: false,
    });
};
