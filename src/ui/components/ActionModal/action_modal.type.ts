import { ModalTypeEnum } from "@/data/enum/modal_type.enum";

export type ActionModalType = {
    onClose: () => void;
    modal: ModalTypeEnum;
    onClick: () => void
}