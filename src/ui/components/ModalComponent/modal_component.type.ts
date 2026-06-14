import { ModalSliceType } from "@/app/store/modalSlice/modal.type";
import { ButtonVariantsEnum } from "@/data/enum/button_variants.enum";
import { ModalTypeEnum } from "@/data/enum/modal_type.enum";

export type ModalComponentType = {
  width?: string;
  onClick: () => void;
  onCloseButton?: () => void;
  modal: ModalSliceType;
  variant: ButtonVariantsEnum;
  factoryType?: ModalTypeEnum;
  props?: Record<string, unknown>;
};

export type ModalComponentVMType = {
  modal: ModalSliceType;
};

export type ModalFactoryType = {
  factoryType: ModalTypeEnum;
  props?: Record<string, unknown>;
  onClick: () => void;
};
