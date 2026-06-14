import { BaseModel } from "@/data/model/base.model";
import { DropdownsResDTO } from "../res_dto/dropdowns_base.res_dto";

export const DropdownsMapper = {
    resDtoToModel: (dto: DropdownsResDTO): BaseModel[] => {
        return dto.data.map((item) => ({
            id: item.id,
            name: item.name,
        }));
    },
};