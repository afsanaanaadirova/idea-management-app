import {
  Dialog,
  DialogPanel,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { Fragment } from "react";
import { ModalType } from "./modal.type";
import XSVG from "@svg/fi_x.svg?react";
import { cn } from "@/app/utils/cn";

const Modal = ({
  children,
  title,
  dialogClassName,
  visible,
  clickOutside = true,
  setVisible,
  hasClose,
  backgroundClassName,
  closeIconClassName
}: ModalType) => {
  return (
    <Transition show={visible} as={Fragment}>
      <Dialog
        as="div"
        className="relative z-50"
        onClose={() => clickOutside && setVisible(false)}
      >
        <TransitionChild
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className={`fixed inset-0 ${backgroundClassName ? backgroundClassName : "bg-black"}  bg-opacity-75`} />
        </TransitionChild>
        <div className="fixed inset-0 overflow-y-auto">
          <div className="w-full flex min-h-full items-center justify-center p-4 text-center">
            <TransitionChild
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <DialogPanel
                className={cn(
                  "transform rounded bg-white dark:bg-lightBlack text-left align-middle shadow-xl transition-all overflow-hidden",
                  dialogClassName
                )}
              >
                {(title || hasClose) && (
                  <div className="relative flex items-center justify-between gap-4 pb-3.5">
                    {title && <h3 className="text-24px600">{title}</h3>}

                    {hasClose && (
                      <button
                        onClick={() => setVisible(false)}
                        className={cn("absolute z-10 right-8 top-6 size-10 flex justify-center items-center ml-auto bg-white hover:bg-gray-100 rounded-xl border border-gray-200 cursor-pointer", closeIconClassName)}
                      >
                        <XSVG className="size-6 text-gray-950" />
                      </button>
                    )}
                  </div>
                )}
                {children}
              </DialogPanel>
            </TransitionChild>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default Modal;
