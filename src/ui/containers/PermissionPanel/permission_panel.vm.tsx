import { CardTitleType } from "@/ui/components/Card/card.type";
import { PermissionPanelDataTitle } from "./permission_panel.type";
import { useEffect, useState } from "react";
import { usersGetByIdApi } from "@/app/entities/user/api/userGetById.api";
import { userDeactivateApi } from "@/app/entities/user/api/userDeactivate.api";
import { toastify } from "@/ui/shared/Toast";
import { ActorTypeEnum } from "@/data/enum/actor_type.enum";
import { ActorTypeNameEnum } from "@/data/enum/actor_type_name.enum";

const PermissionPanelVM = ({ userId }: { userId: number }) => {
    const { data: user, isPending: userGetByIdPending } = usersGetByIdApi(userId);
    const [isActive, setIsActive] = useState<boolean>(false);

    useEffect(() => {
        if (user?.data?.status !== undefined) {
            setIsActive(user.data.status);
        }
    }, [user?.data?.status]);

    const userDeactivate = userDeactivateApi();

    const handleToggle = () => {
        const nextStatus = !isActive;

        userDeactivate.mutate({ id: userId, data: nextStatus }, {
            onSuccess: () => {
                setIsActive(nextStatus);
                toastify.success("Uğurlu əməliyyat");
            },
            onError: (err) => {
                console.error('err', err);
                toastify.error("Uğursuz əməliyyat");
            },
        });
    };

    const data: PermissionPanelDataTitle | undefined = user ? {
        pin: user.data.pin,
        status: isActive,
        roles: user.data.roleIds,
    } : undefined;
    //will remove
    const ActorTypeMap: Record<number, string> = {
        [ActorTypeEnum.ADMIN]: ActorTypeNameEnum.ADMIN,
        [ActorTypeEnum.OPERATOR]: ActorTypeNameEnum.OPERATOR,
        [ActorTypeEnum.LEADER]: ActorTypeNameEnum.LEADER,
        [ActorTypeEnum.APPROVER]: ActorTypeNameEnum.APPROVER,
    };
    const dataTitle: CardTitleType<PermissionPanelDataTitle>[] = [
        {
            name: <p className="text-16px600 text-gray-800">FİN</p>,
            className: "px-0 pb-5 border-b border-gray-200",
            render: (row) => <p className="text-16px400 text-gray-500">{row.pin}</p>
        },
        {
            name: <p className="text-16px600 text-gray-800">Status</p>,
            className: "px-0 pb-5 border-b border-gray-200",
            render: (row) => <p className="text-16px400 text-gray-500">{row.status ? 'Aktiv' : 'Deaktiv'}</p>
        },
        {
            name: <p className="text-16px600 text-gray-800">Rol</p>,
            className: "px-0 pb-5 border-b border-gray-200",
            render: (row) => (
                <p className="text-16px400 text-gray-500">
                    {row.roles.map(r => ActorTypeMap[r.id]).join(', ')}
                </p>
            )
        },
    ] as const;

    return {
        dataTitle,
        isActive,
        handleToggle,
        user,
        data,
        isLoading: userDeactivate.isPending,
        userGetByIdPending
    };
};
export default PermissionPanelVM;
