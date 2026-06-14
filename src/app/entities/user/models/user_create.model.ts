export type UserCreateModel = {
    pin: string;
    name: string;
    surname: string;
    patronymic: string;
    organisationId: number ;
    roleIds: number[];
}