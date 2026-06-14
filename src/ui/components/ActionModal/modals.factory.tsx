import { ButtonVariantsEnum } from "@/data/enum/button_variants.enum"
import { ModalTypeEnum } from "@/data/enum/modal_type.enum"
import { ReactNode } from "react"
import { IconModal } from "../IconModal"

export const ModalsFactory = () => {

    const renderModals = (modal: ModalTypeEnum) => {

        const modals: Partial<Record<ModalTypeEnum, {
            icon: ReactNode
            title: string
            enum: ButtonVariantsEnum
            button: string
            description: string
        }>> = {
            [ModalTypeEnum.CONFIRM]: {
                icon: (
                    <IconModal modalType={ModalTypeEnum.CONFIRM} />
                ),
                title: "Təsdiq et",
                enum: ButtonVariantsEnum.FILLED,
                button: "Təsdiq et",
                description: "Təsdiq etmək istədiyinizə əminsiniz?"
            },
            [ModalTypeEnum.REJECT]: {
                icon: (
                    <IconModal modalType={ModalTypeEnum.REJECT} />
                ),
                title: "İmtina et",
                enum: ButtonVariantsEnum.FILLED_ERROR,
                button: "İmtina et",
                description: "İmtina etdiyiniz təqdirdə duldurduğunuz xanalar yadda saxlanılmayacaq!"
            },
        }

        return modals[modal]
    }

    return { renderModals }
}