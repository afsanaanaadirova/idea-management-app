import axiosInstance from "@/app/lib/axios.config";
import {endpoints} from "@/data/utils/endpoints";
import { CreateCommentModel } from "../models/create_comment.model";

export const createCommentService = async (data: CreateCommentModel) => {
    const res = await axiosInstance.post(endpoints.idea.createComment(), data);
    return res.data
};
