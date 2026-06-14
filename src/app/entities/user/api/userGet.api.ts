import { useQuery } from "@tanstack/react-query";
import { RevalidateTagsEnum } from "@/data/enum/revalidate_tags.enum";
import UserRepository from "../repositories";

export const usersGetApi = (query: string) => {
  return useQuery({
    queryKey: [RevalidateTagsEnum.USERS,query],
    queryFn: () => {
      return UserRepository.userGet(query);
    },
  });
};
