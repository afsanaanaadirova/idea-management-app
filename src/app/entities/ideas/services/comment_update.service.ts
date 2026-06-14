import axiosInstance from "@/app/lib/axios.config";
import { endpoints } from "@/data/utils/endpoints";


export const commentUpdateService = async (id: number, data: FormData) => {
  const response = await axiosInstance.put(
    endpoints.idea.updateCommentMark(id),
    data,
    {
      headers: {
        'Content-Type': 'multipart/form-data', // ← Header əlavə et
      }
    }
  );
    
  return response.data;
};