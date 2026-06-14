import { ApproverCriteriasResDTO } from "../res_dto/get_approver_criterias.res_dto";
import { ApproverCriteriasModel } from "../models/get_approver_criterias.model";

export const ApproverCriteriasMapper = {
    resDtoToModel: (dto: ApproverCriteriasResDTO): ApproverCriteriasModel[] => {
        return dto.data.map(item => ({
            criterionId: item.criterionId,
            name: item.name,
            description: item.description,
            value: item.value,
            isApplicant: item.isApplicant,
            isLeader: item.isLeader
        }));
    },
};