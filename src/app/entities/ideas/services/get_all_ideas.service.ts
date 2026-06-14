import axiosInstance from "@/app/lib/axios.config";
import { endpoints } from "@/data/utils/endpoints";
import { validator } from "@/app/utils/validator";
import { IdeasResDTO } from "../res_dto/get_all_ideas.res_dto";
import { IdeasSchema } from "../schemas/get_all_ideas.schema";

export const GetAllIdeasService = async (query: string) => {
    const res = await axiosInstance.get<IdeasResDTO>(endpoints.ideasGetAll(query));

    return validator({
        endpoint: endpoints.ideasGetAll(query),
        schema: IdeasSchema,
        response: res.data,
    });
}