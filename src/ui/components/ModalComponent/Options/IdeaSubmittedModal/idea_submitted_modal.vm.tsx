import { useAppDispatch } from "@/app/hooks/useRedux";
import { setResetModal } from "@/app/store/modalSlice";

const IdeaSubmittedModalVM = () => {
    const dispatch = useAppDispatch()
    const handleClose = (onCloseButton?: () => void) => {
        dispatch(setResetModal());
        onCloseButton?.();
    };
    return { handleClose }
}

export default IdeaSubmittedModalVM