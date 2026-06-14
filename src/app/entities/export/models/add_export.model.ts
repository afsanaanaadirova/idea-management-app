import { BaseModel } from "@/data/model/base.model";


export type AddExportModel = {
    permitCode: BaseModel | null;
    country: string;
    permitType: string;
    permitKind: string;
    deficitRate: string;
    firstNumber: string;
    lastNumber: string;
    totalCount: string;
    sentCountry: BaseModel | null;
    description: string;
}