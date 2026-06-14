import axiosInstance from "@/app/lib/axios.config";
import {endpoints} from "@/data/utils/endpoints";
import { validator } from "@/app/utils/validator";
import { dropdownsBaseSchema } from "../schemas/resDtoValidations/dropdowns_base.schema";
import { GetRolesResDTO } from "../res_dto/get_roles.dto";

export const getRolesService = async () => {
    const res = await axiosInstance.get<GetRolesResDTO>(endpoints.dropdown.roles())
    return validator({
        endpoint: endpoints.dropdown.roles(),
        schema: dropdownsBaseSchema,
        response: res.data,
    });
}
