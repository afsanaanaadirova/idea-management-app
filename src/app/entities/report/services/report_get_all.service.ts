import axiosInstance from "@/app/lib/axios.config";
import {endpoints} from "@/data/utils/endpoints";
import { validator } from "@/app/utils/validator";
import { reportGetAllSchema } from "../schemas/report_get_all.schema";
import { ReportGetAllResDTO } from "../res_dto/report_get_all.res_dto";

export const reportGetAllService = async (query: string) => {
    const res = await axiosInstance.get<ReportGetAllResDTO>(endpoints.report.ratings(query))
    return validator({
        endpoint: endpoints.report.ratings(query),
        schema: reportGetAllSchema,
        response: res.data,
    });
}