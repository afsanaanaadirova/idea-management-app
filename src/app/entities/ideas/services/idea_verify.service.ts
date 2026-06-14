import axiosInstance from "@/app/lib/axios.config";
import { endpoints } from "@/data/utils/endpoints";
import { IdeaVerifyModel } from "../models/idea_verify.model";

export const ideaVerifyService = async (data: IdeaVerifyModel) => {
  const response = await axiosInstance.put(endpoints.idea.appealVerify(), data);
  return response.data;
};
