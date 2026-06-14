import { ActorTypeEnum } from "@/data/enum/actor_type.enum";

export const getActorLabel = (actor: ActorTypeEnum) => {
    switch (actor) {
        case ActorTypeEnum.ADMIN:
            return "Admin";
        case ActorTypeEnum.APPROVER:
            return "Təsdiqləyici";
        case ActorTypeEnum.LEADER:
            return "Rəhbər";
        case ActorTypeEnum.OPERATOR:
            return "Operator";
        default:
            return "";
    }
}