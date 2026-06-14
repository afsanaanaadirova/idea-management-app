import axiosInstance from "@/app/lib/axios.config"
import { endpoints } from "@/data/utils/endpoints"
import { UserUpdateReqDTO } from "../req_dto/user_update.req_dto"

export const userUpdateService = async (id:number,data: UserUpdateReqDTO) => {
    const res = await axiosInstance.put(endpoints.user.userUpdate(id),data )
    return res.data
}