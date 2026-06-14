import axiosInstance from "@/app/lib/axios.config";
import {endpoints} from "@/data/utils/endpoints";
import { validator } from "@/app/utils/validator";
import { DropdownsResDTO } from "../res_dto/dropdowns_base.res_dto";
import { dropdownsBaseSchema } from "../schemas/resDtoValidations/dropdowns_base.schema";

export const getAppealFileTypesService = async () => {
    const res = await axiosInstance.get<DropdownsResDTO>(endpoints.dropdown.appealFileTypes())
    return validator({
        endpoint: endpoints.dropdown.appealFileTypes(),
        schema: dropdownsBaseSchema,
        response: res.data,
    });
}
