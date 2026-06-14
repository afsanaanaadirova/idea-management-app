import { useQuery } from "@tanstack/react-query";
import { RevalidateTagsEnum } from "@/data/enum/revalidate_tags.enum";
import UserRepository from "../repositories";

export const usersGetByIdApi = (id?: number) => {
  return useQuery({
    queryKey: [RevalidateTagsEnum.USERS, id],
    queryFn: () => UserRepository.userGetById(id as number),
    enabled: typeof id === "number",  
    refetchOnWindowFocus: false,
  });
};
