import { formatDate } from "@/data/utils/dateFormatter";
import { IdeaDetailResponseModel } from "../models/get_idea_by_id_model";
import { IdeaDetailResDTO } from "../res_dto/get_idea_by_id.res_dto";

export const IdeaDetailMapper = {
    resDtoToModel: (dto: IdeaDetailResDTO): IdeaDetailResponseModel => {
        const data = dto.data;
        return {
            success: dto.success,
            data: {
                id: data.id,
                appliedDate: formatDate(data.createdAt, true),
                fullname: data.applierFullName,
                organizationName: data.organisationName,
                ideaFiles: data.ideaFiles,
                comments: data.comments?.map((comment => ({
                    id: comment.id,
                    parentId: comment.parentId,
                    createdAt: formatDate(comment.createdAt, true),
                    comment: comment.comment,
                    author: comment.author,
                    userId: comment.userId,
                    mark: comment.mark,
                    roleId: comment.roleId,
                }))
                ) || null,
                appealStatuses: data.appealStatuses,
                appealCriterionValue: data.averageMark,
                topic: data.topic,
                roleId: data.roleId,
                text: data.text,
                email: data.email,
                status: data.statusName,
                statusId: data.statusId,
                appealCriterionsForLeader: data.appealCriterionsForLeader,
                appealCriterionForConfirmatories: data.appealCriterionForConfirmatories,
            },
            message: dto.message,
            error: dto.error,
            errorCode: dto.errorCode,
        };
    },
};