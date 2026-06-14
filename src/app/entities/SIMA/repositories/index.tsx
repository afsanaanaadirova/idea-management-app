import { SIMAMapper } from "../mappers/SIMA.mapper";
import { SIMAService } from "../services/SIMA.service";
import { SIMARepositoryType } from "./SIMA.repository.type";

export const SIMARepository: SIMARepositoryType = {
  async getSIMA() {
    const getSIMA = await SIMAService();
    return SIMAMapper.resDtoToModel(getSIMA);
  },
};
