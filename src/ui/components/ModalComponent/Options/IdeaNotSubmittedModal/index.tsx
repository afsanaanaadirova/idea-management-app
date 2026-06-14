import { CallOutError } from "@/data/assets/vectors"
import { ButtonVariantsEnum } from "@/data/enum/button_variants.enum"
import Button from "@/ui/shared/Button"
import IdeaNotSubmittedModalVM from "./idea_not_submitted_modal.vm";
import { ModalTypeEnum } from "@/data/enum/modal_type.enum";
import { setModal } from "@/app/store/modalSlice";
import { useAppDispatch } from "@/app/hooks/useRedux";
import { useFormContext } from "react-hook-form";

const IdeaNotSubmittedModal = () => {
    const { handleClose } = IdeaNotSubmittedModalVM()
    const dispatch = useAppDispatch();
    const methods = useFormContext()
    const email = methods.watch('applier.email');
    const sendAgain = () => {
        dispatch(setModal({
            isOpen: true,
            type: ModalTypeEnum.EMAIL_VERIFICATION,
            className: "",
            value: email
        }));
    }
    return (
        <div className="p-4 md:p-8 flex flex-col justify-center items-center max-full md:w-[496px] mx-auto w-[345px]">
            <CallOutError />
            <div className="py-8 text-center">
                <h5 className="text-gray-800 text-24px600">İdeyanız qeydə alınmadı</h5>
                {/* <p className="text-gray-500 text-16px400">Xüsusi şifrə doğru deyil..</p> */}
            </div>
            <div className="flex w-full gap-x-3">
                <Button variant={ButtonVariantsEnum.FILLED_GRAY} onClick={() => handleClose()}>Bağla</Button>
                <Button variant={ButtonVariantsEnum.FILLED} onClick={sendAgain} className="text-14px600">Yenidən göndər</Button>
            </div>
        </div>
    )
}

export default IdeaNotSubmittedModal