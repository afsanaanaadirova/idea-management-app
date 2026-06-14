// ModalComponent.tsx
import Button from "@/ui/shared/Button";
import ModalComponentVM from "./modal_component.vm";
import { ButtonVariantsEnum } from "@/data/enum/button_variants.enum";
import { ModalComponentType } from "./modal_component.type";
import { IconModal } from "../IconModal";
import { ModalTypeEnum } from "@/data/enum/modal_type.enum";
import ModalFactory from "./ModalFactory";
import { CheckIcon } from "@/data/assets/vectors";

const ModalComponent = ({
  modal,
  onClick,
  onCloseButton,
  variant,
  factoryType,
  props
}: ModalComponentType) => {
  const { handleClose } = ModalComponentVM();

  return (
    <div className="">
      {factoryType ? (
        <ModalFactory factoryType={factoryType} onClick={onClick} props={props} />
      ) : (
        <div className="rounded-3xl flex flex-col gap-8 relative z-8 p-8">
          <div className="w-full">
            <IconModal modalType={modal.type as ModalTypeEnum} />
          </div>
          <div className="w-full flex flex-col gap-8 justify-center items-center z-100 opacity-100">
            <div className="flex flex-col gap-2 items-center justify-center">
              <h1 className="text-gray-900 text-24px600">{modal.title}</h1>
              <p className="text-gray-500 text-16px400 text-center">
                {modal.description}
              </p>
            </div>
            <div className="flex justify-between gap-3 w-full">
              <Button onClick={() => handleClose(onCloseButton)} className="text-18px600" variant={ButtonVariantsEnum.FILLED_GRAY}>
                Bağla
              </Button>
              <Button onClick={onClick} className="text-18px600" variant={variant}>
                {modal.buttonText ? modal.buttonText : (
                  <>
                    Təsdiq et <CheckIcon />
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ModalComponent;
