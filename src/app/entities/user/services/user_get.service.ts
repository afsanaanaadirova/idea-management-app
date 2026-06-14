import axiosInstance from "@/app/lib/axios.config";
import {endpoints} from "@/data/utils/endpoints";
import { validator } from "@/app/utils/validator";
import { userGetSchema } from "../schemas/resDtoValidations/user_get.schema";
import { UserGetResDTO } from "../res_dto/user_get.res_dto";

export const getUserService = async (query: string) => {
    const res = await axiosInstance.get<UserGetResDTO>(endpoints.user.userGet(query))
    return validator({
        endpoint: endpoints.user.userGet(query),
        schema: userGetSchema,
        response: res.data,
    });
}