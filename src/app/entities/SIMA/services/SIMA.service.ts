import axiosInstance from "@/app/lib/axios.config";
import { endpoints } from "@/data/utils/endpoints";
import { SIMASchema } from "../schemas/SIMA.schema";
import { validator } from "@/app/utils/validator";
import { SIMAResDTO } from "../res_dto/SIMA.res_dto";

export const SIMAService = async () => {
    const res = await axiosInstance.get<SIMAResDTO>(endpoints.getSIMA())
    return validator({
        endpoint: endpoints.getSIMA(),
        schema: SIMASchema,
        response: res.data,
    });
}