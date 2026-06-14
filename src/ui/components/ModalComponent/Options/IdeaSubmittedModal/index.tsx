import { CallOut } from "@/data/assets/vectors"
import { ButtonVariantsEnum } from "@/data/enum/button_variants.enum"
import Button from "@/ui/shared/Button"
import IdeaSubmittedModalVM from "./idea_submitted_modal.vm"

const IdeaSubmittedModal = () => {
      const { handleClose } = IdeaSubmittedModalVM()
    return (
        <div className="p-8 flex flex-col justify-center items-center max-full md:w-[496px] mx-auto">
            <CallOut />
            <div className="py-8 text-center">
                <h5 className="text-gray-800 text-24px600">İdeyanız qeydə alındı</h5>
                <p className="text-gray-500 text-16px400">İdeyanız 30 gün ərzində cavablandırılacaqdır.</p>
            </div>
            <Button variant={ButtonVariantsEnum.FILLED} onClick={() => handleClose()}>Ana səhifəyə qayıt</Button>
        </div>
    )
}

export default IdeaSubmittedModal