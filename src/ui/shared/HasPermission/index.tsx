import { getCookie } from "@/app/utils/cookies";
import usePermission from "@/app/helpers/usePermission";
import { ActorTypeEnum } from "@/data/enum/actor_type.enum";
import { Navigate } from "react-router-dom";
import { HasPermissonType } from "./has_permisson.type";

const actorAccessPages = {
    [ActorTypeEnum.LEADER]: "/ideas",
    [ActorTypeEnum.OPERATOR]: "/ideas",
    [ActorTypeEnum.ADMIN]: "/adjustments",
    [ActorTypeEnum.APPROVER]: "/ideas",
};

const HasPermission = ({ types, children }: HasPermissonType) => {
    const view = usePermission(types);
    const actor = getCookie("actorTypeId");
    const token = getCookie("token");
    if (!token) {
        return <Navigate to="/login" replace />;
    }

    if (view !== undefined && !view) {
        const actorType = Number(actor) as ActorTypeEnum;
        const redirectPath = actorAccessPages[actorType] || "/";
        return <Navigate to={redirectPath} replace />;
    }

    return children;
};

export default HasPermission;
