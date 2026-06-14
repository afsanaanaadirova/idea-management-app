import axiosInstance from "@/app/lib/axios.config";
import { endpoints } from "@/data/utils/endpoints";
import { validator } from "@/app/utils/validator";
import { CriterionsResDTO } from "../res_dto/criterions.res_dto";
import { CriterionSchema } from "../schemas/criterions.schema";

export const CriterionsService = async () => {
    const res = await axiosInstance.get<CriterionsResDTO>(endpoints.criterions.getAll())
    return validator({
        endpoint: endpoints.criterions.getAll(),
        schema: CriterionSchema,
        response: res.data,
    });
}