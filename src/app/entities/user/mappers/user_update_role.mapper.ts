import {  UserUpdateRoleFormModel, UserUpdateRoleResponseModel } from "../models/user_update_role.model";
import { UserUpdateRoleReqDTO } from "../req_dto/user_update_role.req_dto";
import { UserUpdateRoleResDTO } from "../res_dto/user_update_role.res_dto";

export const userUpdateRoleMapper = {
  modelToReqDto: (model:UserUpdateRoleFormModel ) : UserUpdateRoleReqDTO=> {
    return {
      role: model.role
    };
  },
  resDtoToModel: (dto: UserUpdateRoleResDTO): UserUpdateRoleResponseModel => {
    return {
      token: dto.data.accessToken,
      expiration: dto.data.expiration
    };
  }
};