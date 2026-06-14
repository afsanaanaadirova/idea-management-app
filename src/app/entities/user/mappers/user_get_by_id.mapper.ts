import { UserGetByIdModel } from "../models/user_get_by_id.model";
import { UserGetByIdResDTO } from "../res_dto/user_get_by_id.res_dto";

export const userGetByIdMapper = {
  resDtoToModel: (dto: UserGetByIdResDTO): UserGetByIdModel => {
    return {
      data: {
        pin: dto.data.pin,
        fullName: dto.data.fullName,
        status: dto.data.status,
        organisationId: dto.data.organisationId,
        roleIds: dto.data.roleIds.map(role => ({ id: role.id })),
      },
    };
  },
};
