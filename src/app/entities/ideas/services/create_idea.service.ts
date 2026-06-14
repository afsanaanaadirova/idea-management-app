import axiosInstance from "@/app/lib/axios.config";
import {endpoints} from "@/data/utils/endpoints";

export const createIdeaService = async (formData: FormData) => {
    const res = await axiosInstance.post(endpoints.idea.createIdea(), formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
    return res.data;
};