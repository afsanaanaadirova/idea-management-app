import axiosInstance from "@/app/lib/axios.config";
import {endpoints} from "@/data/utils/endpoints";
import { validator } from "@/app/utils/validator";
import { exportTopOrganisationSchema } from "../schemas/export_top_organisation.schema";
import { ExportTopOrganisationResDTO } from "../res_dto/export_top_organisation.res_dto";

export const exportTopOrganisationService = async (query: string) => {
    const res = await axiosInstance.get<ExportTopOrganisationResDTO>(endpoints.report.exportTopOrganisation(query))
    return validator({
        endpoint: endpoints.report.exportTopOrganisation(query),
        schema: exportTopOrganisationSchema,
        response: res.data,
    });
}