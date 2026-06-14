import { ModalTypeEnum } from "@/data/enum/modal_type.enum";

export type ModalSliceType = {
  type: ModalTypeEnum | null;
  isOpen: boolean;
  className?: string;
  description?: string;
  title?: string;
  buttonText?: string;
  formData?: any | null;
  value?: any;
  loading?:boolean
};
