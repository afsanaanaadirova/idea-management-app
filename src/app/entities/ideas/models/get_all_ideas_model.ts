import { PaginationModel } from "./pagination.model";

export type IdeasModel = {
    id: number;
    organizationName: string,
    topic: string,
    fullname: string,
    rate: string,
    appliedDate: string,
    status: string,
    statusId: number,
}

export type AvailableClaimsModel = {
    id: number,
    name: string,
    displayName: string,
}

export type IdeasResponseModel = {
    ideas: IdeasModel[];
    pagination: PaginationModel
}