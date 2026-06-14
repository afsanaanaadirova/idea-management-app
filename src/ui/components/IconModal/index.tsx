import { AlertSVG } from "@/data/assets/vectors"
import { ModalTypeEnum } from "@/data/enum/modal_type.enum"
import { IconModalType } from "./icon_modal.type"


export const IconModal = ({ modalType }: IconModalType) => {

  return (
    <div className="relative flex justify-center items-center">
      {(modalType === ModalTypeEnum.WARNING) && (
        <div className="size-30 bg-warning-modalBackground rounded-full flex justify-center items-center">
          <div className="size-22 bg-warning-500 rounded-full flex justify-center items-center">
            <AlertSVG className="text-white p-" />
          </div>
        </div>
      )}
    </div>
  )
}
