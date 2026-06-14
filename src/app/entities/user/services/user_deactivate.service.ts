import axiosInstance from "@/app/lib/axios.config"
import { endpoints } from "@/data/utils/endpoints"

export const userDeactivateService = async (id: number, data: boolean) => {
    const res = await axiosInstance.put(endpoints.user.userDeactivate(id), data, {
        headers: {
            'Content-Type': 'application/json'
        }
    });
    return res.data;
}