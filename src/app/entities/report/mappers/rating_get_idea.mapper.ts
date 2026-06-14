import { formatDate } from "@/data/utils/dateFormatter";
import { RatingGetIdeaModel } from "../models/rating_get_idea.model";
import { RatingGetIdeaResDTO } from "../res_dto/rating_get_idea.res_dto";

export const ratingGetIdeaMapper = {
    resDtoToModel: (dto: RatingGetIdeaResDTO): RatingGetIdeaModel[] => {
        return dto.data.map((item) => {
            return {
                id: item.id,
                organisationName: item.organisationName,
                topic: item.topic,
                createdAt: formatDate(item.createdAt, true),
            };
        });
    },
};