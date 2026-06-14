import axiosInstance from "@/app/lib/axios.config";
import { endpoints } from "@/data/utils/endpoints";
import { EvaulateCriteriaModel } from "../models/evaulate_criteria.model";


export const EvaulateCriteriaService = async (id: number, data : EvaulateCriteriaModel) => {

    const response = await axiosInstance.post(
        endpoints.criterions.evaluate(id),
        data,
        {
            headers: {
                'Content-Type': 'application/json', // ← Header əlavə et
            }
        }
    );

    return response.data;
};