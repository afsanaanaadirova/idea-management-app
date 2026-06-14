import { useGetRoles } from "@/app/entities/dropdowns/api/get_roles.api";
import { useOrganisations } from "@/app/entities/dropdowns/api/organisations.api";
import { userCreateApi } from "@/app/entities/user/api/userCreate.api";
import { UserCreateModel } from "@/app/entities/user/models/user_create.model";
import { userSchema } from "@/app/entities/user/schemas/reqDtoValidations/user_create.schema";
import { useAppDispatch } from "@/app/hooks/useRedux";
import { setResetModal } from "@/app/store/modalSlice";
import { toastify } from "@/ui/shared/Toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

const UserAddModalFormVM = () => {
    const userCreate = userCreateApi()
    const dispatch = useAppDispatch()
    const organisations = useOrganisations();
    const { data: roles } = useGetRoles();

    const methods = useForm<UserCreateModel>({
        resolver: zodResolver(userSchema),
        defaultValues: {
            pin: "",
            name: "",
            surname: "",
            patronymic: "",
            organisationId: 0,
            roleIds: [],
        },
    });
    const onSubmit = methods.handleSubmit(
        (data) => {
            userCreate.mutate(data, {
                onSuccess: () => {
                    toastify.success("Istifadəçi uğurla əlavə edildi")
                    dispatch(setResetModal())
                },
                onError() {
                     toastify.error("Bu istifadəçi artıq sistemdə mövcuddur")
                },
            });
        },
        (err) => console.log("err", err)
    );

    const handleClose = () => {
        dispatch(setResetModal())
    }
    return { methods, onSubmit, setResetModal, handleClose, userCreate, organisations,roles }
}

export default UserAddModalFormVM
