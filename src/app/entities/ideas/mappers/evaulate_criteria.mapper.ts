import { EvaulateCriteriaModel } from "../models/evaulate_criteria.model";
import { EvaulateCriteriaReqDTO } from "../req_dto/evaulate_criteria.req_dto";

export const evaulateCriteriaMapper = {
    modelToReqDto: (model: EvaulateCriteriaModel): EvaulateCriteriaReqDTO => {
        return {
            appealCriteria: model.appealCriteria.map((criteria) => ({
                id: criteria.id,
            })),
        };
    },
};
