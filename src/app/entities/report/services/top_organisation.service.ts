import axiosInstance from "@/app/lib/axios.config";
import {endpoints} from "@/data/utils/endpoints";
import { validator } from "@/app/utils/validator";
import { TopOrganisationResDTO } from "../res_dto/top_organisation.res_dto";
import { topOrganisationSchema } from "../schemas/top_organisation.schema";

export const topOrganisationService = async (query: string) => {
    const res = await axiosInstance.get<TopOrganisationResDTO>(endpoints.report.topOrganisation(query))
    return validator({
        endpoint: endpoints.report.topOrganisation(query),
        schema: topOrganisationSchema,
        response: res.data,
    });
}