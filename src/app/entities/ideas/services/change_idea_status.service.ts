import axiosInstance from "@/app/lib/axios.config";
import { endpoints } from "@/data/utils/endpoints";

export const changeIdeaStatusService = async (
  id: number,
  appealStatusId: number,
  text: string
) => {
  const res = await axiosInstance.put(
    endpoints.idea.changeStatus(id),
    null, 
    {
      params: {
        Appeal_Status_Id: appealStatusId,
        Text: text
      }
    }
  );

  return res.data;
};
