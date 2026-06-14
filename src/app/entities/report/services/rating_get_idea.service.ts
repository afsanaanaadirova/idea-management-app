import axiosInstance from "@/app/lib/axios.config";
import {endpoints} from "@/data/utils/endpoints";
import { validator } from "@/app/utils/validator";
import { RatingGetIdeaResDTO } from "../res_dto/rating_get_idea.res_dto";
import { ratingGetIdeaSchema } from "../schemas/rating_get_idea.schema";

export const ratingGetIdeaService = async (query: string) => {
    const res = await axiosInstance.get<RatingGetIdeaResDTO>(endpoints.report.ratingGetIdeas(query))
    return validator({
        endpoint: endpoints.report.ratingGetIdeas(query),
        schema: ratingGetIdeaSchema,
        response: res.data,
    });
}