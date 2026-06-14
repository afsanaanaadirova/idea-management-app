import { userCreateMapper } from "../mappers/user_create.mapper";
import { userGetByIdMapper } from "../mappers/user_get_by_id.mapper";
import { userUpdateMapper } from "../mappers/user_update.mapper";
import { userUpdateRoleMapper } from "../mappers/user_update_role.mapper";
import { UserUpdateRoleResponseModel } from "../models/user_update_role.model";
import { createUserService } from "../services/user_create.service";
import { userDeactivateService } from "../services/user_deactivate.service";
import { getUserService } from "../services/user_get.service";
import { getByIdUserService } from "../services/user_get_by_id.service";
import { userUpdateService } from "../services/user_update.service";
import { userUpdateRoleService } from "../services/user_update_role.service";
import { UserRepositoryType } from "./user.repositroy.type";

const UserRepository: UserRepositoryType = {
    async userGetById(id) {
        const getUserByIdData = await getByIdUserService(id);
        return userGetByIdMapper.resDtoToModel(getUserByIdData);
    },
    async userGet(query) {
        const getUserData = await getUserService(query);
        return userCreateMapper.resDtoToModel(getUserData);
    },
    async userCreate(data) {
        const mappedUserCreateData = userCreateMapper.modelToReqDto(data);
        return await createUserService(mappedUserCreateData);
    },
    async userUpdate(id, data) {
        const mappedUserUpdateData = userUpdateMapper.modelToReqDto(data);
        return await userUpdateService(id, mappedUserUpdateData);
    },
    async userDeactivate(id, data) {
        return await userDeactivateService(id, data);
    },
    async userUpdateRole(data): Promise<UserUpdateRoleResponseModel> {
        const mappedReq = userUpdateRoleMapper.modelToReqDto(data);
        const apiData = await userUpdateRoleService(mappedReq);
        return userUpdateRoleMapper.resDtoToModel(apiData);
    }
};

export default UserRepository;
