import { SIMAModel } from "../models/SIMA.model";
import { SIMAResDTO } from "../res_dto/SIMA.res_dto";

export const SIMAMapper = {
  resDtoToModel: (dto: SIMAResDTO): SIMAModel => {
    return {
      qrUrl: dto.data.qrUrl,
      operationId: dto.data.operationId,
    };
  },
};
