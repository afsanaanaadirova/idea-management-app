import axiosInstance from "@/app/lib/axios.config";
import { endpoints } from "@/data/utils/endpoints";
import { validator } from "@/app/utils/validator";
import { GetApplierInfoByEmailSchema } from "../schemas/get_applier_info_by_email.schema";
import { GetApplierInfoByEmailResDTO } from "../res_dto/get_applier_info_by_email.res_dto";

export const GetApplierInfoByEmailService = async (query: string) => {
    const res = await axiosInstance.get<GetApplierInfoByEmailResDTO>(endpoints.idea.getApplierInfoByEmail(query));

    return validator({
        endpoint: endpoints.idea.getApplierInfoByEmail(query),
        schema: GetApplierInfoByEmailSchema,
        response: res.data,
    });
}