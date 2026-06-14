import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { jwtDecode } from "jwt-decode";
import { userUpdateRoleApi } from '@/app/entities/user/api/userUpdateRole.api';
import { UserUpdateRoleResponseModel } from '@/app/entities/user/models/user_update_role.model';
import { userUpdateRoleSchema } from '@/app/entities/user/schemas/formValidations/user_update_role.schema';
import { useAppDispatch, useAppSelector } from '@/app/hooks/useRedux';
import { setResetModal } from '@/app/store/modalSlice';
import { setCookie } from '@/app/utils/cookies';
import { toastify } from '@/ui/shared/Toast';
import { useGetRoles } from '@/app/entities/dropdowns/api/get_roles.api';
import { ActorTypeEnum } from '@/data/enum/actor_type.enum';


const ChangeRoleModalVM = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const modal = useAppSelector((state) => state.modal);
    const userUpdateRole = userUpdateRoleApi();

    const { data } = useGetRoles();

    const methods = useForm({
        resolver: zodResolver(userUpdateRoleSchema),
        defaultValues: {
            role: null
        },
    });
    const getDefaultRouteByRole = (roleId: string | number) => {
        switch (Number(roleId)) {
            case ActorTypeEnum.ADMIN:
                return "/adjustments";
            case ActorTypeEnum.OPERATOR:
                return "/ideas";
            case ActorTypeEnum.LEADER:
                return "/ideas";
            case ActorTypeEnum.APPROVER:
                return "/ideas";
            default:
                return "/";
        }
    };

    const onSubmit = methods.handleSubmit((formData) => {
        if (!formData.role) return;

        userUpdateRole.mutate(formData, {
            onSuccess: (res: UserUpdateRoleResponseModel) => {

                toastify.success("Uğurlu əməliyyat");

                setCookie("token", res.token, 10);

                const decodedToken = jwtDecode<{
                    CurrentRoleId: string | number;
                }>(res.token);
                if (res.token && res.token.split(".").length === 3) {
                    if (decodedToken?.CurrentRoleId) {
                        setCookie("actorTypeId", String(decodedToken.CurrentRoleId), 10);
                    }
                }

                dispatch(setResetModal());
                if (decodedToken?.CurrentRoleId) {
                    const roleId = String(decodedToken.CurrentRoleId);
                    setCookie("actorTypeId", roleId, 10);

                    const redirectPath = getDefaultRouteByRole(roleId);
                    navigate(redirectPath);
                }

            },
            onError: () => {
                toastify.error("Uğursuz əməliyyat");
                dispatch(setResetModal());
            },
        });
    });

    const handleClose = (onCloseButton?: () => void) => {
        dispatch(setResetModal());
        onCloseButton?.();
    };

    return {
        dispatch,
        handleClose,
        modal,
        data,
        methods,
        onSubmit,
        isLoading: userUpdateRole.isPending
    };
}

export default ChangeRoleModalVM;