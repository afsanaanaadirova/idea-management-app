import { CriterionsModel } from "../models/criterions.model";
import { CriterionsResDTO } from "../res_dto/criterions.res_dto";

export const CriterionsMapper = {
    resDtoToModel: (dto: CriterionsResDTO): CriterionsModel => {
        return dto.data.map((item) => ({
            id: item.id,
            title: item.name,
            description: item.description,
        }));
    },
};