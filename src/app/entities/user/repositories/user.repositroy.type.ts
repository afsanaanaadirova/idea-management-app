import { UserCreateModel } from "../models/user_create.model"
import {  UserListModel} from "../models/user_get.model";
import { UserGetByIdModel } from "../models/user_get_by_id.model";
import { UserUpdateModel } from "../models/user_update.model";
import { UserUpdateRoleFormModel, UserUpdateRoleResponseModel } from "../models/user_update_role.model";

export type UserRepositoryType = {
    userGetById(id: number): Promise<UserGetByIdModel>;
    userGet(query:string): Promise<UserListModel>;
    userCreate(data: UserCreateModel): Promise<unknown>
    userUpdate(id: number, data: UserUpdateModel): Promise<unknown>;
    userDeactivate(id: number,data:boolean): Promise<unknown>;
    userUpdateRole(data:UserUpdateRoleFormModel): Promise<UserUpdateRoleResponseModel>;
} 
