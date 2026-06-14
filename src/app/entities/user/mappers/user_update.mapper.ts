import { UserUpdateModel } from "../models/user_update.model";
import { UserUpdateReqDTO } from "../req_dto/user_update.req_dto";

export const userUpdateMapper = {
  modelToReqDto: (model: UserUpdateModel): UserUpdateReqDTO => {
    return {
      organisationId: model.organisationId,
      roleIds: model.roleIds.map((item) => ({ id: item })), 
    };
  },
}; 