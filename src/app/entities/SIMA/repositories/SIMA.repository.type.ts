import { SIMAModel } from "../models/SIMA.model";

export type SIMARepositoryType = {
  getSIMA(): Promise<SIMAModel>;
};
