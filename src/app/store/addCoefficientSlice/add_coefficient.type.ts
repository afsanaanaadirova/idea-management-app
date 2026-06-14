import { BaseModel } from "@/data/model/base.model";

export type AddCoefficientType = {
  startDate: string;
  endDate: string;
  calculationType?: BaseModel | null;
  coefficientRate?: BaseModel | null;
  deficitRate?: BaseModel | null;
  code?: BaseModel | null;
};
