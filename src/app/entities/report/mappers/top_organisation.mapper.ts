import { TopOrganisationModel } from "../models/top_organisation.model";
import { TopOrganisationResDTO } from "../res_dto/top_organisation.res_dto";

export const topOrganisationMapper = {
    resDtoToModel: (dto: TopOrganisationResDTO): TopOrganisationModel[] => {
     return dto.data.map((item)=>({
             id:item.id,
             name: item.name,
             count: item.count
       }))
    },
};
