import axiosInstance from "@/app/lib/axios.config";
import {endpoints} from "@/data/utils/endpoints";
import { validator } from "@/app/utils/validator";
import { dropdownsBaseSchema } from "../schemas/resDtoValidations/dropdowns_base.schema";
import { DropdownsResDTO } from "../res_dto/dropdowns_base.res_dto";

export const getOrganisationsService = async () => {
    const res = await axiosInstance.get<DropdownsResDTO>(endpoints.dropdown.organisations())
    return validator({
        endpoint: endpoints.dropdown.organisations(),
        schema: dropdownsBaseSchema,
        response: res.data,
    });
}
