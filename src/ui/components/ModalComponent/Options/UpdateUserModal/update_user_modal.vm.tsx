import { userUpdateApi } from "@/app/entities/user/api/userUpdate.api";
import { useAppDispatch, useAppSelector } from "@/app/hooks/useRedux";
import { setModal, setResetModal } from "@/app/store/modalSlice";
import { toastify } from "@/ui/shared/Toast";


const UpdateUserModalVM = () => {
    const dispatch = useAppDispatch()
    const modal = useAppSelector((state) => state.modal);
    const handleClose = (onCloseButton?: () => void) => {
        dispatch(setResetModal());
        onCloseButton?.();
    };
    const userUpdate = userUpdateApi(modal.value);

    const handleConfirm = () => {
        userUpdate.mutate(modal.formData, {
            onSuccess: () => {
                toastify.success("Istifadəçi uğurla redaktə edildi")
                dispatch(setModal({ isOpen: false, type: null }));
                dispatch(setResetModal());
            }
        });

    };
    return { handleClose, handleConfirm,userUpdate }
}

export default UpdateUserModalVM
