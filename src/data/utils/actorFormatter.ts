import { ActorTypeEnum } from "../enum/actor_type.enum";
import { ActorTypeNameEnum } from "../enum/actor_type_name.enum";

export const ActorTypeMap: Record<ActorTypeEnum, ActorTypeNameEnum> = {
    [ActorTypeEnum.ADMIN]: ActorTypeNameEnum.ADMIN,
    [ActorTypeEnum.OPERATOR]: ActorTypeNameEnum.OPERATOR,
    [ActorTypeEnum.LEADER]: ActorTypeNameEnum.LEADER,
    [ActorTypeEnum.APPROVER]: ActorTypeNameEnum.APPROVER,
};