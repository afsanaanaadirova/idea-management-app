import axiosInstance from "@/app/lib/axios.config";
import { endpoints } from "@/data/utils/endpoints";
import { validator } from "@/app/utils/validator";
import { IdeaDetailSchema } from "../schemas/get_idea_by_id.schema";
import { IdeaDetailResDTO } from "../res_dto/get_idea_by_id.res_dto";

export const GetIdeaByIdService = async (id: number) => {
    const res = await axiosInstance.get<IdeaDetailResDTO>(
        endpoints.getIdeaById(id),
    );

    return validator({
        endpoint: endpoints.getIdeaById(id),
        schema: IdeaDetailSchema,
        response: res.data,
    });
};
