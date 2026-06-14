import axiosInstance from "@/app/lib/axios.config";
import { endpoints } from "@/data/utils/endpoints";
import { validator } from "@/app/utils/validator";
import { UserGetByIdResDTO } from "../res_dto/user_get_by_id.res_dto";
import { userGetByIdSchema } from "../schemas/resDtoValidations/user_get_by_id.schema";

export const getByIdUserService = async (id: number) => {
    const res = await axiosInstance.get<UserGetByIdResDTO>(
        endpoints.user.userGetById(id),
    );

    return validator({
        endpoint: endpoints.user.userGetById(id),
        schema: userGetByIdSchema,
        response: res.data,
    });
};
