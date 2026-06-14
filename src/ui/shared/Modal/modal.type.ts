import { PropsWithChildren, ReactElement } from "react";

export type ModalType = PropsWithChildren & {
  title?: string;
  hasClose?: boolean | ReactElement;
  dialogClassName?: string;
  closeButton?: boolean;
  visible: boolean;
  clickOutside?: boolean;
  backgroundClassName?: string;
  closeIconClassName?:string;
  setVisible: (show: boolean) => void;
};
