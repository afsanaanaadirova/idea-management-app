import { CriterionsModel } from "../models/criterions.model";

export type CriterionsRepositoryType = {
    criterions(): Promise<CriterionsModel>;
};
