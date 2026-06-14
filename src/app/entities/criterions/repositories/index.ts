import { CriterionsMapper } from "../mappers/criterions.mapper";
import { CriterionsService } from "../services/criterions.services";
import { CriterionsRepositoryType } from "./criterions.repositroy.type";

export const CriterionsRepository: CriterionsRepositoryType = {
    async criterions() {
        const getCriterions = await CriterionsService();
        return CriterionsMapper.resDtoToModel(getCriterions);
    },
};
