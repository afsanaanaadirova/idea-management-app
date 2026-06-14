import axiosInstance from "@/app/lib/axios.config";
import {endpoints} from "@/data/utils/endpoints";
import { UserCreateModel } from "../models/user_create.model";

export const createUserService = async (data: UserCreateModel) => {
    const res = await axiosInstance.post(endpoints.user.userCreate(), data);
    return res.data
};
