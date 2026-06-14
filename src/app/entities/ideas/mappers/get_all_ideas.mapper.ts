import { formatDate } from "@/data/utils/dateFormatter";
import { IdeasResponseModel } from "../models/get_all_ideas_model";
import { IdeasResDTO } from "../res_dto/get_all_ideas.res_dto";
import { formatTime } from "@/data/utils/timeFormatter";

export const IdeasMapper = {
    resDtoToModel: (dto: IdeasResDTO): IdeasResponseModel => {
        return {
            ideas: dto.data.ideas.map((item) => ({
                id: item.id,
                organizationName: item.organizationName,
                topic: item.topic,
                fullname: item.applierFullName,
                rate: item.averageMark,
                appliedDate: formatDate(item.createdAt),
                appliedTime: formatTime(item.createdAt),
                status: item.appealStatus,
                statusId: item.appealStatusId,
            })),
            pagination: {
                total: dto.data.totalCount,
                perPage: dto.data.pageSize
            }
        };
    },
};