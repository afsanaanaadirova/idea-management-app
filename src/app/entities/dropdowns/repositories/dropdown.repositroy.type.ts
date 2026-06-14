import { BaseModel } from "@/data/model/base.model";

export type DropdownRepositoryType = {
    organisations(): Promise<BaseModel[]>;
    appealStatuses(): Promise<BaseModel[]>;
    appealFileTypes(): Promise<BaseModel[]>;
    appealClaims(query: string): Promise<BaseModel[]>;
    roles(): Promise<BaseModel[]>;
};
