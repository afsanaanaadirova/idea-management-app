import { UserCreateModel } from "../models/user_create.model";
import { UserListModel } from "../models/user_get.model";
import { UserCreateReqDTO } from "../req_dto/user_create.req_dto";
import { UserGetResDTO } from "../res_dto/user_get.res_dto";

export const userCreateMapper = {
  modelToReqDto: (model: UserCreateModel): UserCreateReqDTO => {
    return {
      pin: model.pin,
      name: model.name,
      surname: model.surname,
      patronymic: model.patronymic,
      organisationId: model.organisationId,
      roleIds: [...model.roleIds],
    };
  },
  resDtoToModel: (dto: UserGetResDTO): UserListModel => {
    return {
      users: dto.data.users.map((user) => ({
        id: user.id,
        fullName: user.fulLName,
        roles: user.roles.map((role) => ({
          roleName: role.roleName,
        })),
        active: user.active,
      })),
      pageIndex: dto.data.pageIndex,
      totalPages: dto.data.totalPages,
      totalCount: dto.data.totalCount,
      hasPreviousPage: dto.data.hasPreviousPage,
      hasNextPage: dto.data.hasNextPage,
      pageSize: dto.data.pageSize,
    };
  },
};
