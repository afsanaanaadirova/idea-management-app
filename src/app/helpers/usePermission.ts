import { ActorTypeEnum } from "@/data/enum/actor_type.enum";
import { getCookie } from "../utils/cookies";

const checkPermission = (types: ActorTypeEnum[]) => {
    const user = getCookie("actorTypeId");
    return types.some((t) => t.toString() === user.toString());
};

const usePermission = (types: ActorTypeEnum[]) => {
    return checkPermission(types);
};


export default usePermission;
export { checkPermission };