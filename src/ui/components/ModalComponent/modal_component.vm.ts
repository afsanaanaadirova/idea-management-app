// ModalComponentVM.ts
import { setResetModal } from "@/app/store/modalSlice";
import { useAppDispatch } from "@/app/hooks/useRedux";

const ModalComponentVM = () => {
  const dispatch = useAppDispatch();

  const handleClose = (onCloseButton?: () => void) => {
    dispatch(setResetModal());
    onCloseButton?.(); 
  };

  return {
    dispatch,
    handleClose, 
  };
};

export default ModalComponentVM;
