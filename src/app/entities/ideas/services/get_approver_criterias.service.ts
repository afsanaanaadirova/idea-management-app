import axiosInstance from "@/app/lib/axios.config";
import { endpoints } from "@/data/utils/endpoints";
import { validator } from "@/app/utils/validator";
import { IdeasResDTO } from "../res_dto/get_all_ideas.res_dto";
import { ApproverCriteriasSchema } from "../schemas/get_approver_criterias.schema";

export const GetApproverCriteriasService = async (query: string) => {
    const res = await axiosInstance.get<IdeasResDTO>(endpoints.criterions.getApproverCriterias(query));

    return validator({
        endpoint: endpoints.criterions.getApproverCriterias(query),
        schema: ApproverCriteriasSchema,
        response: res.data,
    });
}